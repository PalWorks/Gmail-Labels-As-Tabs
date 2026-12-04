// SPDX-License-Identifier: AGPL-3.0-only
/**
 * The website's contact form relay.
 *
 * The site is static, on GitHub Pages, so it cannot hold a Resend key: any
 * key in a public page is a public key. This Worker holds it, accepts one
 * kind of request, and sends one kind of email, to one fixed address.
 *
 *   GET  /v1/challenge   a signed, timestamped puzzle the form must solve
 *   POST /v1/contact     the form, as multipart/form-data, with attachments
 *   POST /v1/uninstall   the survey Chrome opens after an uninstall; the
 *                        same defences, no attachments, every field but the
 *                        reason optional
 *   GET  /health
 *
 * Defences, cheapest first, so a flood costs us as little as possible:
 *
 *   1. Origin must be the site (or localhost in development).
 *   2. Size is capped before the body is read.
 *   3. A honeypot field a person never sees; filled means dropped, silently.
 *   4. The challenge: signed by this Worker, at least 3 seconds and at most
 *      2 hours old, and solved with about 65,000 SHA-256 hashes in the
 *      visitor's browser. Cheap for one message, expensive for ten thousand.
 *   5. Every field and every file is validated; files by their bytes.
 *   6. Rate limits: a burst limit per IP, a daily cap per IP and a daily cap
 *      for everyone together, so the worst case is bounded however it comes.
 *   7. Each challenge works once.
 *
 * The recipient is fixed in configuration and the visitor's address is only
 * ever a Reply-To, never a To, so this cannot be used to send mail to anyone
 * else. It sends no confirmation to the visitor for the same reason: an
 * auto-reply to a typed-in address is a way to mail strangers.
 *
 * The contact form is stored nowhere: it is emailed (with its attachments) and, from 2026-12-04,
 * a copy of its text is posted to the owner's Google Chat space at the same time (see
 * contactAnswer in deliver.ts). The KV namespace holds only rate-limit counters and used challenge
 * ids, keyed by an HMAC of the IP rather than the IP, each expiring within a day.
 *
 * The uninstall survey (from 2026-12-04, owner's decision) goes to the owner's Google Chat space,
 * by email only if Chat fails, and is kept in D1 (palworks-feedback) for a year for release
 * planning, without any IP address. See deliver.ts.
 */

import {
  LIMITS,
  UNINSTALL_LIMITS,
  buildEmail,
  buildUninstallEmail,
  validateUninstall,
  checkFiles,
  ipKey,
  isAllowedOrigin,
  issueChallenge,
  toBase64,
  validateFields,
  verifyChallenge,
} from './logic';
import { contactAnswer, deliver, postChat, purgeOld, storeRow, chatSafe, type DbLike } from './deliver';

export interface Env {
  RESEND_API_KEY: string;
  /** Signs challenges and names IPs in rate-limit keys. */
  CHALLENGE_SECRET: string;
  CONTACT_FROM: string;
  CONTACT_TO: string;
  DAILY_PER_IP: string;
  DAILY_GLOBAL: string;
  COUNTERS: KVNamespace;
  BURST?: { limit: (o: { key: string }) => Promise<{ success: boolean }> };
  /** Shared PalWorks feedback counter (palworks-feedback-log); optional, see countFeedback(). */
  FEEDBACK_LOG?: KVNamespace;
  /** Google Chat incoming webhook for the uninstall survey (secret). Without it, email is used. */
  GCHAT_WEBHOOK_URL?: string;
  /** palworks-feedback: uninstall answers kept for a year (deliver.ts). */
  FEEDBACK_DB?: D1Database;
}

/** Names this Worker's submissions in the shared palworks-feedback-log namespace. */
const FEEDBACK_PRODUCT = 'gmail-tabs';

/**
 * Feedback counter for the PalWorks ops dashboard (added 2026-11-30). After a submission has
 * been delivered, it writes one KV key naming the product, the kind and the time, never the
 * message, the reply address or the diagnostics. Best-effort by design: with no binding it does
 * nothing, a failed write is swallowed, and the write finishes after the response through
 * waitUntil, so it can never change what the person submitting sees. Keys expire after 400 days.
 */
function countFeedback(env: Env, ctx: { waitUntil(p: Promise<unknown>): void } | undefined, kind: string): void {
  try {
    if (!env || !env.FEEDBACK_LOG) return;
    const key = `${FEEDBACK_PRODUCT}/${kind}/${new Date().toISOString()}/${crypto.randomUUID().slice(0, 8)}`;
    const write = env.FEEDBACK_LOG.put(key, '1', { expirationTtl: 400 * 86400 }).catch(() => {});
    if (ctx && typeof ctx.waitUntil === 'function') ctx.waitUntil(write);
  } catch {
    // never let the counter affect the reply
  }
}

function cors(origin: string | null): Record<string, string> {
  return isAllowedOrigin(origin)
    ? {
        'Access-Control-Allow-Origin': origin as string,
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Max-Age': '86400',
        Vary: 'Origin',
      }
    : { Vary: 'Origin' };
}

function json(body: unknown, status: number, origin: string | null): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...cors(origin) },
  });
}

const today = () => new Date().toISOString().slice(0, 10);
const SEND_TIMEOUT_MS = 8000;

/** Increment a daily counter; true when it was already at the cap. Fails open if KV is down. */
async function overCap(env: Env, key: string, cap: number): Promise<boolean> {
  try {
    const n = parseInt((await env.COUNTERS.get(key)) || '0', 10);
    if (n >= cap) return true;
    await env.COUNTERS.put(key, String(n + 1), { expirationTtl: 60 * 60 * 26 });
    return false;
  } catch {
    return false;
  }
}

type Refusal = Response;

/**
 * The checks every form shares, in order: challenge, rate limits, one use per
 * challenge. Returns a refusal to send back, or null to go ahead. Field
 * validation happens before this, so a message that only needs a correction
 * keeps its challenge and costs no part of anyone's quota.
 */
async function admit(request: Request, env: Env, origin: string | null, form: FormData): Promise<Refusal | null> {
  const challenge = await verifyChallenge(env.CHALLENGE_SECRET, form.get('challenge'), form.get('solution'));
  if (!challenge.ok) {
    const message =
      challenge.reason === 'expired'
        ? 'This form has been open a long time. Reload the page and send it again.'
        : challenge.reason === 'too-fast'
          ? 'That was faster than a person can type. Wait a moment and send it again.'
          : 'The form could not be verified. Reload the page and try again.';
    return json({ error: message, retry: true }, 400, origin);
  }

  const ip = request.headers.get('cf-connecting-ip') || 'unknown';
  const who = await ipKey(env.CHALLENGE_SECRET, ip);
  if (env.BURST) {
    try {
      const { success } = await env.BURST.limit({ key: who });
      if (!success) return json({ error: 'Too many messages in a short time. Wait a minute and try again.' }, 429, origin);
    } catch {
      /* the daily caps below still hold */
    }
  }
  if (await overCap(env, `ip:${today()}:${who}`, Number(env.DAILY_PER_IP || 10))) {
    return json({ error: 'You have sent a lot of messages today. Write to us by email instead.' }, 429, origin);
  }
  if (await overCap(env, `all:${today()}`, Number(env.DAILY_GLOBAL || 200))) {
    return json({ error: 'The form is busy today. Write to us by email instead.' }, 503, origin);
  }

  // One use per challenge, so a solved puzzle cannot be replayed.
  const usedKey = `used:${challenge.nonce}`;
  try {
    if (await env.COUNTERS.get(usedKey)) return json({ error: 'This form was already sent. Reload the page to send another.', retry: true }, 409, origin);
    await env.COUNTERS.put(usedKey, '1', { expirationTtl: Math.ceil(LIMITS.maxAgeMs / 1000) + 60 });
  } catch {
    /* fail open: the signature and the age still bound a replay */
  }
  return null;
}

/** Hand one email to Resend: 'ok', or why it did not go. */
async function sendEmail(
  env: Env,
  mail: { subject: string; text: string; html: string },
  replyTo: string,
  attachments: { filename: string; content: string }[] = []
): Promise<'ok' | 'timeout' | 'failed'> {
  let res: Response;
  try {
    res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: env.CONTACT_FROM,
        to: [env.CONTACT_TO],
        reply_to: replyTo ? [replyTo] : undefined,
        subject: mail.subject,
        text: mail.text,
        html: mail.html,
        attachments: attachments.length ? attachments : undefined,
      }),
      // Resend normally answers in well under a second. Past this, say so
      // rather than hold the visitor's form open.
      signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
    });
  } catch (e) {
    return e instanceof Error && (e.name === 'TimeoutError' || e.name === 'AbortError') ? 'timeout' : 'failed';
  }
  // Never echo the provider's answer: it can name the account.
  return res.ok ? 'ok' : 'failed';
}

/** The answer to the visitor for how the sending went. */
function answer(sent: 'ok' | 'timeout' | 'failed', origin: string | null): Response {
  if (sent === 'timeout') {
    return json({ error: 'Sending took too long. Try again in a few minutes, or write to us by email.' }, 504, origin);
  }
  if (sent === 'failed') {
    return json({ error: 'The message could not be sent just now. Try again in a few minutes, or write to us by email.' }, 502, origin);
  }
  return json({ ok: true }, 200, origin);
}

/** Read a multipart form under a size cap; a refusal when it is not one. */
async function readForm(request: Request, origin: string | null, maxBytes: number, tooLarge: string): Promise<FormData | Refusal> {
  const declared = Number(request.headers.get('content-length') || '0');
  if (declared > maxBytes) return json({ error: tooLarge }, 413, origin);
  if (!(request.headers.get('content-type') || '').startsWith('multipart/form-data')) {
    return json({ error: 'Unexpected request.' }, 415, origin);
  }
  try {
    return await request.formData();
  } catch {
    return json({ error: 'Unexpected request.' }, 400, origin);
  }
}

async function handleContact(request: Request, env: Env, origin: string | null, ctx?: { waitUntil(p: Promise<unknown>): void }): Promise<Response> {
  const form = await readForm(request, origin, LIMITS.requestBytes, 'That is too large to send. Attachments can add up to 10 MB.');
  if (form instanceof Response) return form;

  // A person never sees this field. Answer as if it worked, so a bot learns nothing.
  if (String(form.get('website') || '').trim()) return json({ ok: true }, 200, origin);

  const raw: Record<string, unknown> = {};
  for (const k of ['name', 'email', 'topic', 'subject', 'message']) raw[k] = form.get(k);
  const checked = validateFields(raw);
  if ('error' in checked) return json({ error: checked.error, field: checked.field }, 400, origin);

  const uploads: { name: string; bytes: Uint8Array }[] = [];
  for (const entry of form.getAll('attachments') as unknown as (string | File)[]) {
    if (typeof entry === 'string') continue;
    uploads.push({ name: entry.name, bytes: new Uint8Array(await entry.arrayBuffer()) });
  }
  const files = checkFiles(uploads);
  if ('error' in files) return json({ error: files.error, field: 'attachments' }, 400, origin);

  const refused = await admit(request, env, origin, form);
  if (refused) return refused;

  const country = request.headers.get('cf-ipcountry') || 'unknown';
  const mail = buildEmail(checked.fields, { country, files: files.files });
  const attachments = files.files.map((f) => ({ filename: f.filename, content: toBase64(f.bytes) }));
  const note = attachments.length ? '\n(The attached files are in the email to support@palworks.ai.)' : '';
  const [sent, chatOk] = await Promise.all([
    sendEmail(env, mail, checked.fields.email, attachments),
    postChat(fetch, env.GCHAT_WEBHOOK_URL, 'gmail-tabs-contact', chatSafe(`*Gmail Tabs website message*${note}\n${mail.text}`)),
  ]);
  const res = answer(contactAnswer(sent, chatOk, attachments.length > 0), origin);
  if (res.status === 200) countFeedback(env, ctx, 'contact');
  return res;
}

async function handleUninstall(request: Request, env: Env, origin: string | null, ctx?: { waitUntil(p: Promise<unknown>): void }): Promise<Response> {
  const form = await readForm(request, origin, UNINSTALL_LIMITS.requestBytes, 'That is too long to send.');
  if (form instanceof Response) return form;
  if (String(form.get('website') || '').trim()) return json({ ok: true }, 200, origin);

  const raw: Record<string, unknown> = {};
  for (const k of ['reason', 'details', 'otherExtension', 'email', 'version']) raw[k] = form.get(k);
  const checked = validateUninstall(raw);
  if ('error' in checked) return json({ error: checked.error, field: checked.field }, 400, origin);

  const refused = await admit(request, env, origin, form);
  if (refused) return refused;

  const country = request.headers.get('cf-ipcountry') || 'unknown';
  const f = checked.fields;
  const mail = buildUninstallEmail(f, { country });
  const db = env.FEEDBACK_DB as unknown as DbLike | undefined;
  const result = await deliver({
    chat: () => postChat(fetch, env.GCHAT_WEBHOOK_URL, 'gmail-tabs-uninstall', chatSafe(`*Gmail Tabs uninstall survey*\n${mail.text}`)),
    email: async () => (await sendEmail(env, mail, f.email)) === 'ok',
    store: (delivered) =>
      storeRow(
        db,
        {
          product: FEEDBACK_PRODUCT,
          kind: 'uninstall',
          category: f.reason,
          message: f.details,
          replyTo: f.email,
          extra: { otherExtension: f.otherExtension, version: f.version, country },
        },
        delivered
      ),
  });
  if (ctx && typeof ctx.waitUntil === 'function') ctx.waitUntil(purgeOld(db));
  if (!result.ok) {
    return json({ error: 'The message could not be sent just now. Try again in a few minutes, or write to us by email.' }, 502, origin);
  }
  countFeedback(env, ctx, 'uninstall');
  return json({ ok: true }, 200, origin);
}

export default {
  async fetch(request: Request, env: Env, ctx?: { waitUntil(p: Promise<unknown>): void }): Promise<Response> {
    const url = new URL(request.url);
    const origin = request.headers.get('origin');

    if (url.pathname === '/health') return json({ ok: true }, 200, origin);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: isAllowedOrigin(origin) ? 204 : 403, headers: cors(origin) });
    }
    if (!['/v1/challenge', '/v1/contact', '/v1/uninstall'].includes(url.pathname)) return json({ error: 'Not found' }, 404, origin);
    if (!isAllowedOrigin(origin)) return json({ error: 'Not allowed' }, 403, origin);

    try {
      if (url.pathname === '/v1/challenge') {
        if (request.method !== 'GET') return json({ error: 'Method not allowed' }, 405, origin);
        return json({ challenge: await issueChallenge(env.CHALLENGE_SECRET) }, 200, origin);
      }
      if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405, origin);
      if (url.pathname === '/v1/uninstall') return await handleUninstall(request, env, origin, ctx);
      return await handleContact(request, env, origin, ctx);
    } catch {
      return json({ error: 'Something went wrong on our side. Write to us by email instead.' }, 500, origin);
    }
  },
};
