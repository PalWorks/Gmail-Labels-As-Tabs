// SPDX-License-Identifier: AGPL-3.0-only
/**
 * switching.ts
 *
 * For people already using another Gmail tab extension: what each one does,
 * and how to move across. Data only, so the page, its Article and FAQ markup,
 * and llms-full.txt are the same words.
 *
 * Every claim about another extension is what its own Chrome Web Store listing
 * (or, for price, its own pricing page) said on SWITCH_UPDATED. Where a listing
 * says nothing about a feature, the table says "Not listed" rather than "No":
 * absence from a listing is not proof of absence. Where this extension lacks
 * something, the table says so. A comparison that only flatters is an advert,
 * and answer engines quote the page that gives the whole answer.
 */

export const SWITCH_UPDATED = '2026-12-04';

export const SWITCH_TITLE = 'Switching from Gmail Tabs by cloudHQ or another Gmail tab extension';

export const SWITCH_SUMMARY =
  'Gmail Tabs by cloudHQ, Inbox Zero Tabs, TabMail and Better Gmail Tabs all put Gmail labels or searches in tabs. Gmail Labels and Search Queries as Tabs does the same, free and open source, with a live unread count on every tab and the option to drag mail onto a tab to label it. Your tabs are labels and searches, so moving across means adding the same ones again: a few minutes, with no export needed.';

/** The comparison. The last column is always this extension. */
export const SWITCH_COMPARISON = {
  columns: ['Gmail Tabs by cloudHQ', 'Inbox Zero Tabs', 'TabMail', 'Better Gmail Tabs', 'This extension'],
  rows: [
    {
      label: 'Price',
      values: ['Free 30-day trial, then $2.99 per user a month', 'Free', 'Free', 'Free', 'Free'],
      plain: true,
    },
    { label: 'Open source', values: ['Not listed', 'Not listed', 'Not listed', 'Source on GitHub', 'Yes, AGPL 3.0'] },
    { label: 'Labels as tabs', values: ['Yes, with or without sublabels', 'Yes, as searches', 'Yes', 'Yes', 'Yes'] },
    { label: 'Any Gmail search as a tab', values: ['Yes', 'Yes', 'Yes', 'Yes', 'Yes'] },
    { label: 'Unread count on each tab', values: ['Not listed', 'Not listed', 'Yes', 'Not listed', 'Yes'] },
    { label: 'Tab colours', values: ['Yes', 'Not listed', 'Yes, with icons', 'Yes', 'Yes, twelve'] },
    {
      label: "Add a tab from a label's own menu",
      values: ['Yes', 'Not listed', 'Not listed', 'Not listed', 'Yes'],
    },
    {
      label: 'Drag mail onto a tab to label it',
      values: ['Not listed', 'Not listed', 'Not listed', 'Not listed', 'Yes, with Gmail’s Undo'],
    },
    {
      label: 'Keyboard shortcuts',
      values: [
        'Not listed',
        'Yes, Command-K for mail actions',
        'Yes, Alt+1 to 9 to jump to a tab',
        'Not listed',
        'Not yet (Tab-key navigation only)',
      ],
    },
    { label: 'Separate tabs per Gmail account', values: ['Not listed', 'Yes', 'Yes', 'Not listed', 'Yes'] },
    {
      label: 'Cleanup rules for old mail',
      values: ['Not listed', 'Not listed', 'Not listed', 'Not listed', 'Yes, in your own Google account'],
    },
  ],
} as const;

export interface SwitchSection {
  readonly id: string;
  readonly heading: string;
  readonly paragraphs: readonly string[];
  /** Numbered steps, shown after the paragraphs. */
  readonly steps?: readonly string[];
}

export const SWITCH_SECTIONS: readonly SwitchSection[] = [
  {
    id: 'before',
    heading: 'Before you switch: note what your tabs show',
    paragraphs: [
      'There is nothing to export. A tab in any of these extensions is a Gmail label or a Gmail search, so all you need is the list: which labels, and which searches. In most of them, editing a tab shows its search. Copy each one somewhere for a moment.',
    ],
  },
  {
    id: 'move',
    heading: 'Move your tabs across',
    paragraphs: ['Install Gmail Labels and Search Queries as Tabs from the Chrome Web Store, open Gmail, then:'],
    steps: [
      'For each label tab: in Gmail’s left sidebar, click the three dots beside the label and choose "Show as Tabs". Sublabels work the same way.',
      'For each search tab: run the search in Gmail as usual, then press the + button at the end of the tab bar. The tab runs the search live every time you click it.',
      'To give a tab a colour or a shorter name, open its menu on the bar and choose Edit tab.',
      'Drag tabs into the order you want. Your tabs sync through Chrome, and each Gmail account keeps its own.',
    ],
  },
  {
    id: 'remove-old',
    heading: 'Then remove the old extension',
    paragraphs: [
      'Two tab extensions can run side by side, but you would see two bars, one above the other. Once your tabs are across, open chrome://extensions and remove the old one. Its tabs were only labels and searches, and those stay in Gmail.',
    ],
  },
  {
    id: 'differences',
    heading: 'What is the same, and what is different',
    paragraphs: [
      'The everyday part is the same: a bar above the inbox, one click to a label or a search, colours, drag to reorder. Every tab here also shows its unread count, the same number Gmail shows in its sidebar.',
      'Some things are different. You can drag conversations onto a label tab to label them, with Gmail’s own Undo; optional cleanup rules archive or trash old mail on a schedule, through a script that runs in your own Google account; and optional sender icons show which organisation each email is from.',
      'Some things are not here yet. There are no keyboard shortcuts for switching tabs, no tab groups or icons, no per-tab desktop alerts and no side panel; TabMail lists all of those. Keyboard shortcuts are planned next.',
    ],
  },
];

export const SWITCH_FAQ: readonly { question: string; answer: string }[] = [
  {
    question: 'Is there a free alternative to Gmail Tabs by cloudHQ?',
    answer:
      'Yes. Gmail Labels and Search Queries as Tabs puts Gmail labels and searches in a tab bar above the inbox, with a live unread count on each tab, and it is free and open source. On 4 December 2026 Gmail Tabs by cloudHQ offered a 30-day trial, then $2.99 per user a month.',
  },
  {
    question: 'Can I import my tabs from cloudHQ or another tab extension?',
    answer:
      'Not directly: the extensions do not share a file format. You do not need one, because each tab is just a Gmail label or a Gmail search. Choose "Show as Tabs" in a label’s menu, or run a search and press the + button, and the same tab is back.',
  },
  {
    question: 'Can I use two Gmail tab extensions at the same time?',
    answer:
      'They can run together, but you would see two tab bars above the inbox. Move your tabs across first, then remove the old extension from chrome://extensions.',
  },
  {
    question: 'Does it read my email?',
    answer:
      'No. It reads label names and unread counts from the Gmail page in your browser. Message content is never read, stored or sent anywhere.',
  },
  {
    question: 'Does it work with Google Workspace accounts?',
    answer:
      'Yes. Workspace Gmail runs on mail.google.com like personal Gmail, so it works the same way unless your administrator blocks Chrome extensions.',
  },
];
