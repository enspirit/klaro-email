import type { ShotName } from './shots';

/** Where a red pen rings a picture: x, y, width and height, all in hundredths of the width of the picture. */
export type Ring = [x: number, y: number, width: number, height: number];

/** What to look at in the screens of the cure page, on a computer. The close-ups of a phone have their own. */
export const rings: Partial<Record<ShotName, Ring[]>> = {
  loop: [[64.2, 3, 26.4, 4.4]],
  turn: [[24, 10.1, 10.8, 3.4], [24, 18.9, 10.8, 3.4]],
  'turn-rule': [[25.4, 13.8, 28.6, 6.2], [26.2, 41, 9.6, 5.6]],
  'chase-rule': [[26.6, 12.3, 20.6, 12.6], [27.4, 42.8, 10, 5.4]],
  aside: [[.4, 26.8, 18.8, 9.2], [24, 10.1, 8.8, 3.2], [24, 18.6, 8, 3.2]],
  'aside-rules': [[21.4, 23, 12.4, 3.6], [62.2, 30.2, 11.4, 9.2]],
  decide: [[2.4, 11.6, 17, 3.8]],
  board: [[2.4, 11.2, 17.2, 13.4]],
  important: [[2.4, 26.8, 17, 3.8], [50.2, 18.4, 5.2, 3], [50.2, 31.2, 5.2, 3]],
  mailboxes: [[52.6, 16.8, 6.2, 3], [72.3, 18.3, 6.2, 3], [51.2, 29.4, 7.2, 3]],
  'mailboxes-filter': [[63, 16, 18.2, 8.2]],
  'mailboxes-list': [[20.8, 12.4, 28.6, 17]],
  'split-person': [[2, 26.8, 17.8, 8.6]],
  'split-category': [[2, 26.8, 17.8, 12.8]],
  'split-rules': [[61.2, 16.6, 15, 14.8]],
  replies: [[69, 25, 8.8, 19.6]],
  draft: [[52, 21, 40, 3.8]],
};
