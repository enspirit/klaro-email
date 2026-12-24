/** The width each screen of the product was taken at, in CSS pixels: it is never shown larger. */
export const naturalWidth = {
  board: 1280,
  aside: 1280,
  'aside-rules': 1280,
  mailboxes: 1280,
  'mailboxes-filter': 1280,
  'mailboxes-list': 1280,
  'turn-rule': 798,
  'chase-rule': 864,
  'split-person': 1280,
  'split-category': 1280,
  'split-rules': 1280,
  replies: 1280,
  draft: 1280,
  decide: 1280,
  turn: 1280,
  important: 1280,
  loop: 1280,
  'start-organisation': 1440,
  'start-question': 940,
  'start-proposal': 940,
  'start-mailbox': 560,
  'start-folder': 940,
  'start-boards': 1020,
} as const;

export type ShotName = keyof typeof naturalWidth;

/** The screens that say nothing on a phone: they were not taken there. */
export const wideOnly: ShotName[] = ['mailboxes-list', 'replies'];
