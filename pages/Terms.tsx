// SPDX-License-Identifier: AGPL-3.0-only
import React from 'react';
import { DocPage } from '../components/DocPage';
import { SiteLink as Link } from '../components/SiteLink';
import { REPO_URL, SUPPORT_EMAIL } from '../content/site';

// Updated by hand, so the page never claims to be fresher than the last
// time somebody actually read it. Same reason as in Privacy.tsx.
//
// The licence governs the code: terms cannot take back what the GNU AGPL 3.0
// grants (2026-09-29). Rewritten short on 2026-12-07 (owner: crisp and terse).
const LAST_UPDATED = '7 December 2026';

export const Terms: React.FC = () => (
  <DocPage
    title="Terms of use"
    crumb="Terms"
    meta={<>Last updated {LAST_UPDATED}.</>}
    lede="The extension is free and open source under the GNU AGPL 3.0, a commercial licence is available, and it comes with no warranty."
  >
    <h2>1. Agreement</h2>
    <p>
      These terms are between you and PalWorks, who publish Gmail Labels and Search Queries as Tabs ("the extension")
      and this website. Installing the extension or using this site means you accept them.
    </p>

    <h2>2. Licence</h2>
    <p>
      From version 1.9.0 the code is under the{' '}
      <a href={`${REPO_URL}/blob/main/LICENSE`} target="_blank" rel="noopener">
        GNU Affero General Public License 3.0
      </a>
      . Where these terms and the licence disagree about the code, the licence wins. For use without its obligations, a{' '}
      <a href={`${REPO_URL}/blob/main/COMMERCIAL-LICENSE.md`} target="_blank" rel="noopener">
        commercial licence
      </a>{' '}
      is available. Versions up to 1.8.1 remain under the MIT license. The name, the logo and this site are not
      licensed: a modified copy must not suggest it is ours.
    </p>

    <h2>3. Use</h2>
    <ul>
      <li>Use it lawfully, and only with Gmail accounts you are entitled to use.</li>
      <li>Gmail and Chrome belong to Google. The extension is not made or endorsed by Google, and a Gmail change can break part of it until we fix it.</li>
      <li>It is free. We may change it or stop publishing it at any time.</li>
    </ul>

    <h2>4. Cleanup rules</h2>
    <p>
      Cleanup rules run as a script in your own Google account, under Google's terms. Read it before you run it. You are
      responsible for the rules you choose; mail they remove goes to Trash, where Gmail keeps it for 30 days.
    </p>

    <h2>5. Messages to us</h2>
    <p>
      We use feedback and messages to answer you and improve the extension. Do not send passwords, other people's mail,
      spam or anything harmful. See the <Link to="/privacy/">privacy policy</Link>.
    </p>

    <h2>6. No warranty, limited liability</h2>
    <p>
      The extension and this site are provided "as is", without warranty of any kind, as in sections 15 and 16 of the
      GNU AGPL 3.0. To the fullest extent the law allows, PalWorks and the contributors are not liable for any indirect
      or consequential loss, or for lost data, mail, profit or business, from using or being unable to use them.
    </p>

    <h2>7. Changes</h2>
    <p>
      We may update these terms; the date above moves when we do, and the <Link to="/changelog/">changelog</Link> notes
      material changes. Using the extension after a change means you accept it.
    </p>

    <h2>Contact</h2>
    <p>
      <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>, or the <Link to="/contact/">contact page</Link>.
    </p>
  </DocPage>
);
