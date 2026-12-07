// SPDX-License-Identifier: AGPL-3.0-only
import React from 'react';
import { SiteLink as Link } from '../components/SiteLink';
import { DocPage } from '../components/DocPage';

// Keep this in step with the extension. Every claim below is checked against
// SECURITY.md and DECISIONS.md in the extension repository, and the version
// and date are updated by hand so the page never claims to be fresher than
// the last time somebody actually read it.
//
// Rewritten short on 2026-12-07 (owner: crisp and terse, no internal workings).
// The extension's CI fetches this page and fails if it stops naming any
// outbound host or permission: tally.so, gmail-tabs-feedback.sunmooncal.workers.dev,
// mail.google.com, t0.gstatic.com, www.google.com, storage, downloads,
// scripting and Microsoft Clarity must all stay on it.
const LAST_UPDATED = '7 December 2026';
const COVERS_VERSION = '1.12.0';

const GOOGLE_PRIVACY = 'https://policies.google.com/privacy';

export const Privacy: React.FC = () => (
  <DocPage
    title="Privacy policy"
    crumb="Privacy policy"
    meta={<>Last updated {LAST_UPDATED}. Covers extension version {COVERS_VERSION}.</>}
    lede="The extension runs in your browser. No account, no analytics, no ads. It never sends your mail, contacts, label names or tab names anywhere."
  >
    <h2>1. What the extension stores</h2>
    <p>
      Your tabs, rules and preferences are kept in Chrome's own sync storage, under your Google account. Your theme and
      a few small records of whether the extension works in your Gmail stay on your device. Nothing about your mail is
      stored. You can export or delete all of it from the extension's Settings, and uninstalling removes it.
    </p>

    <h2>2. What leaves your browser</h2>
    <p>
      <strong>Website icons.</strong> To show who an email is from, the extension asks Google's icon service for the
      sender's icon, at <code>t0.gstatic.com</code> or <code>www.google.com</code>. Only the sender's domain is sent, such
      as <code>example.com</code>, never an address, a name or anything in a message. This is on by default from version
      1.12.0; turn it off in Settings. Google handles these requests under{' '}
      <a href={GOOGLE_PRIVACY} target="_blank" rel="noopener noreferrer">its privacy policy</a>.
    </p>
    <p>
      <strong>Feedback you send.</strong> Only when you press Send: your message, its category, a reply address if you
      leave one (it starts as your Gmail address; clear it to send without one) and, if the box is ticked, the
      extension version, your browser build and how many tabs, rules and accounts you have. It goes to our relay on
      Cloudflare, at <code>gmail-tabs-feedback.sunmooncal.workers.dev</code>, which delivers it to our team through Google Chat, or by
      email through Resend, and keeps it for one year without your IP address.
    </p>
    <p id="uninstall">
      <strong>After you uninstall.</strong> Chrome opens a page on this site, <Link to="/uninstalled/">/uninstalled/</Link>,
      with one optional question. Nothing is sent unless you answer; an answer is handled like feedback. Version 1.8.1
      and earlier used a form at <code>tally.so</code> instead.
    </p>

    <h2>3. Permissions</h2>
    <ul>
      <li><code>storage</code>: keep your tabs and settings.</li>
      <li><code>downloads</code>: save the backup file when you press Export.</li>
      <li><code>scripting</code>: start the tab bar in a Gmail tab that was already open.</li>
      <li>
        <code>https://mail.google.com/*</code>: run inside Gmail, and nowhere else.
      </li>
    </ul>

    <h2>4. Cleanup rules</h2>
    <p>
      Cleanup rules are a Google Apps Script that you add to your own Google account. It runs as you, and we never see it
      or its results.
    </p>

    <h2 id="website">5. This website</h2>
    <p>
      This site, not the extension, uses Google Analytics and Microsoft Clarity to see how pages are used, and Google
      Fonts for its typefaces. The homepage video loads from YouTube only when you press play. The{' '}
      <Link to="/contact/">contact form</Link> sends your message to our relay at <code>gmail-tabs-contact.palworks.ai</code>,
      which delivers it to our team through Google Chat and email; we use your address only to reply.
    </p>

    <h2>6. Your rights</h2>
    <p>
      We hold personal data only when you send it to us. Ask us what we hold, or to correct or delete it, at{' '}
      <a href="mailto:support@palworks.ai">support@palworks.ai</a>. The extension and this site are not meant for
      children under 13.
    </p>

    <h2>7. Changes</h2>
    <p>
      When the extension changes what it does, this page changes with it, and the date above moves. See the{' '}
      <Link to="/changelog/">changelog</Link>.
    </p>

    <h2>Contact</h2>
    <p>
      PalWorks publishes the extension and this site. Write to <a href="mailto:support@palworks.ai">support@palworks.ai</a>{' '}
      or use the <Link to="/contact/">contact page</Link>.
    </p>
  </DocPage>
);
