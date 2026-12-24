import type { ProblemKey, Voice } from '../data/problems';
import { all, calm, one, perFrame, press, setCurrent } from './dom';
import { runShares } from './shares';
import { visitor } from './visitor';

/** The first page: the sheet, the order of the meeting, and what speaks of both. */
export function openMeeting(): void {
  const shares = new Map(runShares().map((share) => [share.key, share.element]));
  const agenda = new Map(all('[data-item]').map((item) => [item.dataset.item as ProblemKey, item]));
  const room = one('[data-shares]')!;
  const list = one('[data-agenda]')!;
  const rest = one('[data-rest]')!;

  /* Which share is on screen. */
  const whereAmI = () => {
    const line = innerHeight * 0.45;
    for (const [key, item] of agenda) {
      const { top, bottom, height } = shares.get(key)!.getBoundingClientRect();
      const here = height > 0 && top <= line && bottom > line;
      item.classList.toggle('is-current', here);
      setCurrent(item.firstElementChild!, here, 'step');
    }
  };

  /* Ticked shares first, in the order of the sheet; then a line; then the others. */
  const arrange = () => {
    const mine = visitor.mine();
    const others = visitor.problems().filter((key) => !mine.includes(key));
    [...mine, ...others].forEach((key, i) => {
      const share = shares.get(key)!;
      share.classList.toggle('share--flip', i % 2 === 1);
      room.append(share);
      list.append(agenda.get(key)!);
    });
    rest.hidden = !mine.length || !others.length;
    if (!rest.hidden) shares.get(others[0]!)!.before(rest);
    whereAmI();
  };

  followSheet(arrange);
  visitor.follow(() => {
    for (const [key, share] of shares) share.classList.toggle('is-mine', visitor.hasTicked(key));
    for (const [key, item] of agenda) item.classList.toggle('is-mine', visitor.hasTicked(key));
  });
  arrange();
  followRooms(arrange);
  const look = perFrame(whereAmI);
  addEventListener('scroll', look, { passive: true });
  addEventListener('resize', look);
}

/* The sheet, and the hands raised in the room, say the same. Only the sheet reorders the meeting: a share does not
   move under the visitor who is reading it. */
function followSheet(arrange: () => void): void {
  const boxes = all<HTMLInputElement>('input[data-problem]');
  const hands = all('[data-raise]');
  const start = one('[data-start]')!;
  const sentences: [string, string][] = JSON.parse(start.dataset.start!);
  for (const box of boxes) {
    box.addEventListener('change', () => {
      visitor.tick(box.dataset.problem as ProblemKey, box.checked);
      arrange();
    });
  }
  for (const hand of hands) {
    hand.addEventListener('click', () => visitor.tick(hand.dataset.raise as ProblemKey, !visitor.hasTicked(hand.dataset.raise!)));
  }
  visitor.follow(() => {
    boxes.forEach((box) => (box.checked = visitor.hasTicked(box.dataset.problem!)));
    hands.forEach((hand) => press(hand, visitor.hasTicked(hand.dataset.raise!)));
    const [label, note] = sentences[visitor.mine().length]!;
    one('[data-start-label]', start)!.textContent = label;
    one('[data-start-note]', start)!.textContent = note;
  });
}

/* Who came is said on the sheet; it is changed in the agenda and at the door ajar, which lead back to the first share. */
function followRooms(arrange: () => void): void {
  const stickers = all<HTMLInputElement>('input[name="who"]');
  const doors = all('[data-set-who]');
  const come = (who: Voice) => {
    visitor.come(who);
    arrange();
  };
  stickers.forEach((sticker) => sticker.addEventListener('change', () => come(sticker.value as Voice)));
  for (const door of doors) {
    door.addEventListener('click', () => {
      if (door.dataset.setWho === visitor.who) return;
      come(door.dataset.setWho as Voice);
      one('#meeting')?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
    });
  }
  visitor.follow(() => {
    stickers.forEach((sticker) => (sticker.checked = sticker.value === visitor.who));
    doors.filter((door) => door.hasAttribute('aria-pressed')).forEach((door) => press(door, door.dataset.setWho === visitor.who));
  });
}
