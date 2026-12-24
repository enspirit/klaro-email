import type { HabitKey } from './habits';

/** On a phone a habit is shown by one detail of the product, close up: what proves it, and nothing beside it.
 *  Each is cut from a screen of src/assets/shots/, by `npm run close-ups`: x, y, width and height, in its pixels.
 *  The rings are drawn over what to look at, in hundredths of the width of the detail. */
export interface CloseUp {
  from: string;
  cut: [x: number, y: number, width: number, height: number];
  rings: [x: number, y: number, width: number, height: number][];
}

export const closeUps: Record<HabitKey, CloseUp> = {
  loop: { from: 'loop', cut: [1310, 0, 1045, 1110], rings: [[31.5, 7, 65, 11]] },
  turn: { from: 'board', cut: [1030, 150, 980, 1040], rings: [[2.5, 33, 27, 7.5], [53.5, 29, 25, 7.5]] },
  chase: { from: 'chase-rule.phone', cut: [0, 200, 780, 594], rings: [[33, 16.5, 46, 18], [35.5, 40, 21, 10]] },
  aside: { from: 'aside.phone', cut: [0, 0, 780, 782], rings: [[17, 35, 27, 8.5], [17, 63, 26, 8.5]] },
  decide: { from: 'board', cut: [0, 150, 1010, 1060], rings: [[5, 14, 44, 10.5]] },
  important: { from: 'important', cut: [510, 10, 1000, 1060], rings: [[77, 46, 14, 8], [77, 79, 14, 8]] },
  desk: { from: 'mailboxes', cut: [1030, 150, 980, 1060], rings: [[31, 28.5, 17, 8], [79.5, 32.5, 19, 8], [29, 61.5, 19, 8]] },
  split: { from: 'split-person', cut: [0, 240, 1010, 1040], rings: [[2, 43, 49, 23]] },
  once: { from: 'replies', cut: [535, 262, 1000, 1018], rings: [] },
};
