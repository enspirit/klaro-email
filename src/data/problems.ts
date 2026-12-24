import type { HabitKey } from './habits';

/** What bothers about email: each problem is said by who answers alone, by a team, or by both, and the meeting
 *  leads from it to the habit that cures it first. This is also the order of the sign-in sheet. */
export const problems = [
  { key: 'unread', only: 'alone', cure: 'decide' },
  { key: 'who', only: 'team', cure: 'split' },
  { key: 'questions', only: 'team', cure: 'once' },
  { key: 'noise', only: null, cure: 'aside' },
  { key: 'mailboxes', only: 'alone', cure: 'desk' },
  { key: 'answer', only: null, cure: 'turn' },
  { key: 'followup', only: null, cure: 'chase' },
  { key: 'todos', only: null, cure: 'loop' },
] as const satisfies readonly { key: string; only: Voice | null; cure: HabitKey }[];

export type Voice = 'alone' | 'team';
export type ProblemKey = (typeof problems)[number]['key'];
export const voices: readonly Voice[] = ['alone', 'team'];
