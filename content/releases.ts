// SPDX-License-Identifier: AGPL-3.0-only
/**
 * releases.ts
 *
 * Release history, as data, for the changelog page and its structured data.
 */

import { isLive } from './site';

// Mirrors CHANGELOG.md in the extension repository, trimmed to what a user
// would care about. When a release ships, add an entry here too: the store
// listing links to this page. An entry for a version newer than the one the
// store serves is written ahead and stays hidden until LIVE_VERSION reaches it.
export type Release = {
  version: string;
  date: string;
  tag: string;
  /** The dotted version this entry is for, to hide it until the store serves it. */
  release: string;
  summary: string;
  points: { title: string; body: string }[];
};

const ALL_RELEASES: Release[] = [
  {
    version: 'v1.12.3',
    release: '1.12.3',
    date: 'December 2026',
    tag: 'Room for many tabs',
    summary: 'Choose what the tab bar does when your tabs do not fit: wrap them, or scroll them on one line. Settings now confirms every change.',
    points: [
      {
        title: 'Wrap or scroll',
        body:
          'Settings, "When tabs don\'t fit": wrap the tabs, with + and the settings icon kept at the right of the first row, or horizontally scroll them on one line with arrows. On one line the open tab stays in view, a dot on an arrow shows unread mail beyond it, and holding a dragged email over an arrow scrolls to any tab.',
      },
      {
        title: 'Settings says it saved',
        body:
          'Every change in Settings shows a short green note, such as "Settings saved" or "Tab added". A change that could not be saved says so in red.',
      },
      {
        title: 'A clean slate after updates',
        body:
          'Each part of the Gmail integration in Settings starts afresh after an update and shows "Not used yet" until it runs, instead of an old message from the version before.',
      },
    ],
  },
  {
    version: 'v1.12.2',
    release: '1.12.2',
    date: 'December 2026',
    tag: 'Counts that keep up',
    summary:
      'Unread counts for labels Gmail\'s left-hand menu does not show now update as soon as you read, unread or move mail.',
    points: [
      {
        title: 'Counts that keep up',
        body:
          'A label under a collapsed parent, or under "More" in Gmail\'s left-hand menu, now shows the right unread count right after you read, unread or move mail, without reloading Gmail.',
      },
      {
        title: 'Fixes',
        body:
          'A count no longer shows on the wrong tab when two labels have look-alike names, and two Gmail windows saving at the same moment no longer undo each other.',
      },
    ],
  },
  {
    version: 'v1.12.1',
    release: '1.12.1',
    date: '9 December 2026',
    tag: 'One email, one tab',
    summary:
      'A dropped email now leaves your other tabs, coloured tabs take no extra room, an AI assistant can set up your tabs, and clicking the tab you are on brings in new mail.',
    points: [
      {
        title: 'One email, one tab',
        body:
          'Dropping an email on a tab moves it there and removes it from your other tabs, so it shows in one place. Settings can keep it on your other tabs, or only add the label. The first drop says so.',
      },
      {
        title: 'Colour as an outline',
        body: 'A coloured tab now has an outline in its colour instead of a dot, so it is no wider than a plain one. The dot is one setting away.',
      },
      {
        title: 'Tab sets from an AI assistant',
        body:
          'Ask Claude, ChatGPT or Gemini for a tab set, paste it into Settings, see the tabs it adds, and press Add. It only ever adds.',
      },
      {
        title: 'Click the tab you are on to refresh',
        body: 'Clicking the tab already showing reloads its list, as Gmail\'s own sidebar does.',
      },
      {
        title: 'Fixes',
        body:
          'A tab\'s colour can be removed again, sender icon settings grey out while sender icons are off, and the Focus starter set\'s Starred tab takes drops.',
      },
    ],
  },
  {
    version: 'v1.12.0',
    release: '1.12.0',
    date: '8 December 2026',
    tag: 'No silent dead ends',
    summary:
      'Dragging works again with Gmail\'s new drag pointer, a drop moves the email where you dropped it, starter tabs set up a useful bar in one click, and anything that cannot happen now says why.',
    points: [
      {
        title: 'Dragging works again',
        body:
          'Gmail changed the pointer it shows while you drag an email. Drops recognise it again, and the tab the email will land on stands out.',
      },
      {
        title: 'A drop moves the email',
        body:
          'Dropping an email on a tab moves it there, wherever you drag it from. One setting switches back to only adding the label. Drop on Inbox to move it back, or on Starred to star it.',
      },
      {
        title: 'Nothing ends in silence',
        body:
          'If a drop, a shortcut or a tab cannot work, a short note says why, and a tab whose label is gone is marked.',
      },
      {
        title: 'Starter tabs',
        body: 'A useful bar in one click, from four sets: Focus, Work, Life admin and the new Catch up.',
      },
      {
        title: 'Sender icons for everyone',
        body: 'Each inbox row shows who it is from, with the sender\'s icon. On by default; turn it off in Settings.',
      },
      {
        title: 'Clearer Settings, Auto theme',
        body:
          'Settings is numbered in reading order and shorter, with tips on hover. The bar follows Gmail\'s light or dark theme by default.',
      },
    ],
  },
  {
    version: 'v1.11.0',
    release: '1.11.0',
    date: '5 December 2026',
    tag: 'Drops that just work',
    summary:
      'A drop on a tab now ends with a green note and never leaves Gmail\'s menu open, cleanup rules start with one press of Run, a new icon, and many small fixes from a full review.',
    points: [
      {
        title: 'Drag, drop, done',
        body:
          'Dropping an email on a tab no longer shows Gmail\'s Label menu, and it can no longer stay open. A green note says "Added to" the label and fades away; Gmail\'s own Undo is still there.',
      },
      {
        title: 'Cleanup in three steps',
        body:
          'Copy the script, paste it into a new Apps Script project, press Run. It schedules itself to run once a day; one function stops it.',
      },
      {
        title: 'Feedback reaches us faster',
        body:
          'What you send from Settings now reaches our team at once, and we keep it for a year to plan fixes from it, never with your network address.',
      },
      {
        title: 'A new icon',
        body: 'An envelope with tabs along its top, easier to spot among your extensions.',
      },
      {
        title: 'Fixes from a full review',
        body:
          'Several quick drops in a row all land, labels in any language get their own unread count, and a backup includes the edit you just made.',
      },
    ],
  },
  {
    version: 'v1.10.0',
    release: '1.10.0',
    date: '4 December 2026',
    tag: 'Drag mail onto a tab',
    summary:
      'Drag emails onto a label tab, a tab bar that stays where it belongs, searches that open as searches, and one permission fewer. Built from two reports a user sent with a screen recording.',
    points: [
      {
        title: 'Drag emails onto a tab',
        body:
          'Drop conversations on a label tab and they get that label, just like a drop on the label in Gmail\'s sidebar, with Gmail\'s own Undo. From the inbox they move there; from anywhere else, the label is added.',
      },
      {
        title: 'The bar stays above your emails',
        body:
          'In some Gmail layouts the tab bar could end up below the message list, or out of sight, until the page was reloaded. It now always sits under Gmail\'s toolbar.',
      },
      {
        title: 'Advanced search tabs open the search',
        body:
          'A tab saved from Gmail\'s advanced search now opens its results directly instead of the search form, and a "within 1 month" range always means the last month.',
      },
      {
        title: 'Matches Gmail\'s theme',
        body:
          'The bar takes the colour Gmail uses behind it, so it is seamless in Gmail\'s dark theme, and over a photo theme it lets Gmail\'s own card show through.',
      },
      {
        title: 'One permission fewer',
        body:
          'The extension no longer asks to manage your apps and extensions; the Uninstall button in Settings works without it.',
      },
      {
        title: 'Your reply address, filled in',
        body:
          'The feedback form in Settings, and the page that asks why you removed the extension, start with your Gmail address in the optional reply field. Clear it if you would rather not hear back.',
      },
    ],
  },
  {
    version: 'v1.9.0',
    release: '1.9.0',
    date: '26 November 2026',
    tag: 'Counts that match Gmail',
    summary:
      'Unread counts now match Gmail\'s own, Settings open on the account you came from, and four more tab colours. Built from the first feedback users sent.',
    points: [
      {
        title: 'Unread counts match Gmail',
        body:
          'Each tab shows the number Gmail shows for the same view in its sidebar, and follows it as it changes. The inbox no longer counts every category when Gmail shows Primary, labels inside other labels count correctly, and counts work in every language.',
      },
      {
        title: 'Settings open on your account',
        body:
          'With several Gmail accounts, opening Settings from one of them now shows that account\'s tabs and rules, not the first account\'s.',
      },
      {
        title: 'Four more colours',
        body: 'Brown, gray, indigo and lime, twelve in all.',
      },
      {
        title: 'A rating ask, once',
        body:
          'After a week of use the tab bar asks whether you would like to rate the extension. Not now puts it away for a month; Don\'t ask again ends it.',
      },
      {
        title: 'The goodbye page is ours',
        body:
          'Removing the extension opens a one-question page on this website instead of a third-party form, so an answer reaches us and no one else.',
      },
    ],
  },
  {
    version: 'v1.8.1',
    release: '1.8.1',
    date: '30 September 2026',
    tag: 'Sender icons & Gmail menu',
    summary:
      'Add a label from Gmail\'s own menu, see who mail is from at a glance, and no reload after installing. Carries everything built since 1.6.2, and the fixes from a full audit before release.',
    points: [
      {
        title: 'Cleanup templates that act on Gmail\'s categories',
        body:
          'Clean Promotions, Quiet Social and Clear Updates now act on Gmail\'s own categories. Archive and mark-as-read rules keep making progress on large mailboxes. Regenerate your script to get the fixes.',
      },
      {
        title: '"Show as Tabs" in Gmail\'s label menu',
        body:
          'The three dots beside any label in the sidebar now end with "Show as Tabs", or "Remove from Tabs" if it already has one. Sublabels work the same way.',
      },
      {
        title: 'Sender icons, off until you turn them on',
        body:
          'A small chip at the start of each inbox row names the organisation the mail is from, such as mashreq.com, with a coloured letter. Turn on Load website icons as well and the organisation\'s own icon replaces the letter; only the domain is sent, to Google\'s icon service.',
      },
      {
        title: 'No reload after installing or updating',
        body:
          'A Gmail tab that was already open gets the tab bar on its own, without losing an open draft. This is what the new scripting permission is for, and it runs only on mail.google.com.',
      },
      {
        title: 'Only the tab you are looking at is highlighted',
        body:
          'Opening a sublabel no longer lights its parent\'s tab as well, and a tab for "Delete" no longer reacts to "Deleted Items".',
      },
    ],
  },
  {
    version: 'v1.6.2',
    release: '1.6.2',
    date: '22 September 2026',
    tag: 'Onboarding & polish',
    summary:
      'A tour that shows you the extension instead of describing it, a menu behind the toolbar icon, and an end to the black flash while everything loads.',
    points: [
      {
        title: 'A one-minute tour, over your own inbox',
        body:
          'Six steps, each one demonstrating the tab bar in a working miniature inside the panel: labels moving up out of the sidebar, a search being saved as a tab, unread counts filling in, colours, dragging to reorder, and the cleanup script a rule generates. The last step is the theme picker, and your real tab bar changes behind the panel as you choose. It opens on install and you can reopen it any time from the toolbar icon or from Settings.',
      },
      {
        title: 'A menu behind the toolbar icon',
        body:
          'Configure tabs, Show me around, All settings, and Help & support. Clicking the icon used to do nothing at all unless you were already on Gmail; now it offers to open Gmail for you.',
      },
      {
        title: 'No more black flash',
        body:
          'The tab bar used to appear over Gmail as a dark strip for a moment before settling into your theme, and the settings page opened black before turning light. Both were the extension painting a colour before it knew which one you wanted. It now shows nothing rather than a guess, and the settings page opens in the theme you last used.',
      },
      {
        title: '"System" means Gmail\'s theme, not your computer\'s',
        body:
          "Gmail's theme is an account setting, so a dark desktop says nothing about the inbox the tab bar has to blend into. If your desktop is dark and your Gmail is light, the bar, the tour, the toolbar menu and the settings page now all follow Gmail. Your desktop is used only when no Gmail tab has reported a theme yet.",
      },
    ],
  },
  {
    version: 'v1.5.0',
    release: '1.5.0',
    date: '21 September 2026',
    tag: 'Hardening',
    summary:
      'No new features. This release is about correctness and safety, and about the tests that stop each problem coming back.',
    points: [
      {
        title: 'Automation rules could act on the wrong mail',
        body:
          'A label whose name contains a space was put into the Gmail search unquoted, so a rule on "Old Stuff" searched for Old AND Stuff and could match threads that were never in that label. With a trash rule, unattended. The label is now quoted, each run is capped at 200 threads, and every thread is re-checked for the exact label before anything touches it. If you already generated a script, regenerate it: the old copy on your account keeps the old query until you replace it.',
      },
      {
        title: 'Settings could be lost when two windows wrote at once',
        body:
          'Changing tabs in Gmail while the options page was open could silently overwrite one of the two. All changes now go through a single writer and are applied as operations, not as whole-list overwrites, so a reorder made against a stale list no longer drops a tab somebody else just added.',
      },
      {
        title: 'The options page follows changes made elsewhere',
        body:
          'It used to go stale the moment anything changed in a Gmail tab and stay stale. It now updates live, keeps your cursor where it was, and waits if you are mid-drag.',
      },
      {
        title: 'Unread counts no longer read as zero after a dropped request',
        body:
          'A failed check kept showing nothing for half a minute. It now keeps the last known count and retries with a growing delay.',
      },
      {
        title: 'The tab bar picks the right theme on a slow connection',
        body:
          "Gmail's own styling can arrive after the extension has already drawn. The bar now notices and corrects itself.",
      },
      {
        title: 'Safer imports, and two accessibility fixes',
        body:
          'A crafted backup file can no longer inject anything into the options page, and two remaining colours now meet WCAG AA contrast.',
      },
    ],
  },
  {
    version: 'v1.4.0',
    release: '1.4.0',
    date: '21 September 2026',
    tag: 'Feedback',
    summary: 'A way to reach us without leaving the extension.',
    points: [
      {
        title: 'Support & Feedback form, built in',
        body:
          'Pick a category, write a message, add a reply address if you want one, and send. Diagnostics (version, browser build, and how many tabs, rules and accounts you have) are attached only if you leave the tick box on, and never include label names, tab names, addresses or mail.',
      },
    ],
  },
  {
    version: 'v1.3.0',
    release: '1.3.0',
    date: '9 July 2026',
    tag: 'Colours & rules',
    summary: 'Make the bar yours, and automate the boring parts.',
    points: [
      {
        title: 'Custom tab colours',
        body:
          'Eight theme-safe colours, shown as a dot on the bar and a swatch in your lists. Colour is decorative, never the only way to tell tabs apart.',
      },
      {
        title: 'Automation rule templates',
        body:
          'One-click presets: Clean Promotions, Tidy Newsletters, Quiet Social, Archive Receipts, Clear Updates. Applying one creates the tab and the rule together.',
      },
      {
        title: 'System theme now follows Gmail, not your desktop',
        body:
          'Gmail\'s theme is an account setting, so a dark desktop with a light Gmail used to give you a dark bar over a light inbox. It now reads Gmail itself and keeps up when you switch.',
      },
    ],
  },
  {
    version: 'v1.2.1',
    release: '1.2.1',
    date: '7 July 2026',
    tag: 'Fixes',
    summary: 'Accessibility and multi-account polish.',
    points: [
      {
        title: 'Theme and counts across several accounts',
        body:
          'Theme changes now propagate across multiple Gmail accounts open in one window, and unread counts work for search-query tabs.',
      },
    ],
  },
  {
    version: 'v1.1.0 and v1.2.0',
    release: '1.2.0',
    date: '2025 to 2026',
    tag: 'Foundations',
    summary: 'Rebuilt internals, a real test suite and a real build pipeline.',
    points: [
      {
        title: 'Modular rewrite',
        body:
          'The extension was split into focused modules with continuous integration, which is what made everything after it possible.',
      },
    ],
  },
  {
    version: 'v1.0.0',
    release: '1.0.0',
    date: '2025',
    tag: 'Initial release',
    summary: 'The first version, with the core idea intact.',
    points: [
      {
        title: 'Pin labels and searches as tabs',
        body:
          'Per-account tabs, unread counts, drag-and-drop reordering, automation rules with generated Apps Script, onboarding and data export.',
      },
    ],
  },
];


/** Releases the store has served, newest first. */
export const RELEASES: readonly Release[] = ALL_RELEASES.filter((r) => isLive(r.release));

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** '22 September 2026' to '2026-09-22'; undefined for a date without a day, such as '2025'. */
export function isoDate(date: string): string | undefined {
  const m = /^(\d{1,2}) ([A-Za-z]+) (\d{4})$/.exec(date.trim());
  if (!m) return undefined;
  const month = MONTHS.indexOf(m[2]) + 1;
  if (!month) return undefined;
  return `${m[3]}-${String(month).padStart(2, '0')}-${m[1].padStart(2, '0')}`;
}
