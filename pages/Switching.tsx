// SPDX-License-Identifier: AGPL-3.0-only
import React from 'react';
import { DocPage } from '../components/DocPage';
import { SiteLink as Link } from '../components/SiteLink';
import { CompareTable } from '../components/sections/Sections';
import { SWITCH_COMPARISON, SWITCH_FAQ, SWITCH_SECTIONS, SWITCH_SUMMARY, SWITCH_TITLE, SWITCH_UPDATED } from '../content/switching';
import { storeLink } from '../lib/links';
import { readableDate } from '../lib/dates';

export const Switching: React.FC = () => (
  <DocPage
    title={SWITCH_TITLE}
    crumb="Switching extensions"
    lede={SWITCH_SUMMARY}
    meta={
      <>
        Updated <time dateTime={SWITCH_UPDATED}>{readableDate(SWITCH_UPDATED)}</time> by PalWorks, who make the
        extension compared here. Other extensions are described from their own Chrome Web Store listings on that date.
      </>
    }
    wide
  >
    <nav aria-label="On this page" className="doc__toc">
      <h2>On this page</h2>
      <ul>
        <li>
          <a href="#at-a-glance">At a glance</a>
        </li>
        {SWITCH_SECTIONS.map((s) => (
          <li key={s.id}>
            <a href={`#${s.id}`}>{s.heading}</a>
          </li>
        ))}
        <li>
          <a href="#questions">Questions</a>
        </li>
      </ul>
    </nav>

    <h2 id="at-a-glance">At a glance</h2>
    <CompareTable caption="Gmail tab extensions, from their Chrome Web Store listings" data={SWITCH_COMPARISON} />
    <p>
      "Not listed" means the extension's listing does not mention it, not that it is missing. Prices and features change:
      check each listing before you decide.
    </p>

    {SWITCH_SECTIONS.map((s) => (
      <section key={s.id} aria-labelledby={s.id}>
        <h2 id={s.id}>{s.heading}</h2>
        {s.paragraphs.map((p) => (
          <p key={p.slice(0, 40)}>{p}</p>
        ))}
        {s.steps && (
          <ol>
            {s.steps.map((step) => (
              <li key={step.slice(0, 40)}>{step}</li>
            ))}
          </ol>
        )}
      </section>
    ))}

    <section aria-labelledby="questions">
      <h2 id="questions">Questions</h2>
      {SWITCH_FAQ.map((q) => (
        <React.Fragment key={q.question}>
          <h3>{q.question}</h3>
          <p>{q.answer}</p>
        </React.Fragment>
      ))}
    </section>

    <p>
      New to tabs in Gmail? <Link to="/gmail-custom-tabs/">How to add custom tabs to Gmail</Link> compares Gmail's own
      options too.
    </p>

    <p className="doc__cta">
      <a className="btn btn--primary btn--lg" href={storeLink('switching')} target="_blank" rel="noopener">
        Add Gmail Labels as Tabs to Chrome, free
      </a>
    </p>
  </DocPage>
);
