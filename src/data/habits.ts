import type { ProblemKey } from './problems';
import type { ShotName } from './shots';

export const habitKeys = ['loop', 'turn', 'chase', 'aside', 'decide', 'important', 'desk', 'split', 'once'] as const;
export type HabitKey = (typeof habitKeys)[number];

export interface Habit {
  key: HabitKey;
  /** The problems it cures, the first one it answers best. */
  cures: ProblemKey[];
  /** The screens of the product that show it. */
  shots: ShotName[];
  /** The habits that go with it, linked at the end of its articles. */
  related: HabitKey[];
}

/** The nine habits, in the order of the cure page: three times three. Their names and what they say are words (src/i18n). */
export const habits: Habit[] = [
  /* What work is: a conversation, open until it is done, and in somebody's hands. */
  { key: 'loop', cures: ['todos'], shots: ['loop'], related: ['turn', 'chase'] },
  { key: 'turn', cures: ['answer'], shots: ['turn', 'turn-rule'], related: ['chase', 'important'] },
  { key: 'chase', cures: ['followup'], shots: ['chase-rule'], related: ['turn', 'loop'] },
  /* What comes in, and what is read first. */
  { key: 'aside', cures: ['noise', 'unread'], shots: ['aside', 'aside-rules'], related: ['decide', 'once'] },
  { key: 'decide', cures: ['unread'], shots: ['decide', 'board'], related: ['aside', 'turn'] },
  { key: 'important', cures: ['answer'], shots: ['important'], related: ['turn', 'decide'] },
  /* Several mailboxes, several people. */
  { key: 'desk', cures: ['mailboxes'], shots: ['mailboxes', 'mailboxes-filter', 'mailboxes-list'], related: ['split', 'aside'] },
  { key: 'split', cures: ['who'], shots: ['split-person', 'split-category', 'split-rules'], related: ['once', 'desk'] },
  { key: 'once', cures: ['questions'], shots: ['replies', 'draft'], related: ['split', 'aside'] },
];
