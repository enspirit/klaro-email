import type { ProblemKey } from '../data/problems';
import { all, one } from './dom';

/* What moves in a drawing beyond its style sheet. Each says what happens while the mess lasts (pain), and when it is
   over (relief); both return how to stop. */
export interface Play {
  pain: () => () => void;
  relief?: () => () => void;
}

const mix = (a: number, b: number, t: number) => a + (b - a) * t;

function every(ms: number, run: () => void): () => void {
  const id = setInterval(run, ms);
  return () => clearInterval(id);
}

/** A loop that blends a wild motion (amount 1) into rest (amount 0), as slowly as asked. */
function blender(draw: (time: number, amount: number) => void) {
  let amount = 0;
  let goal = 0;
  let pace = 190;
  let frame = 0;
  let last = 0;
  let time = 0;
  const step = (now: number) => {
    const spent = Math.min(48, now - last);
    last = now;
    time += spent / 1000;
    amount += (goal - amount) * Math.min(1, spent / pace);
    if (Math.abs(goal - amount) < 0.003) amount = goal;
    draw(time, amount);
    frame = goal === 0 && amount === 0 ? 0 : requestAnimationFrame(step);
  };
  const pause = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };
  return (value: number, ms = 190) => {
    goal = value;
    pace = ms;
    if (!frame) {
      last = performance.now();
      frame = requestAnimationFrame(step);
    }
    return pause;
  };
}

/** Where a thing rests: data-slot="x,y". */
function slotOf(element: HTMLElement): { x: number; y: number } {
  const [x = 0, y = 0] = element.dataset.slot!.split(',').map(Number);
  return { x, y };
}

function moveTo(element: HTMLElement, x: number, y: number, turn: number): void {
  element.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${turn.toFixed(1)}deg)`;
}

export const plays: Partial<Record<ProblemKey, (share: HTMLElement) => Play>> = {
  /* The counter of unread only ever goes up. */
  unread(share) {
    const count = one('[data-count]', share)!;
    let unread = Number(count.textContent);
    return {
      pain: () => every(480, () => {
        unread += 1 + Math.floor(Math.random() * 3);
        count.textContent = String(unread);
      }),
    };
  },

  /* Three mailboxes in the air, then three mailboxes in a row. */
  mailboxes(share) {
    const boxes = all('.jb', share).map((box) => ({ box, slot: slotOf(box) }));
    const juggle = blender((time, amount) => {
      boxes.forEach(({ box, slot }, i) => {
        if (amount === 0) {
          box.style.transform = '';
          return;
        }
        const angle = time * 3.3 + i * 2.094;
        moveTo(box, mix(slot.x, 149 + Math.cos(angle) * 98, amount), mix(slot.y, 118 + Math.sin(angle) * 74, amount), Math.sin(angle * 2 + i) * 14 * amount);
      });
    });
    return { pain: () => juggle(1), relief: () => juggle(0, 460) };
  },

  /* The days go by on the wall. */
  answer(share) {
    const label = one('[data-day]', share)!;
    const page = one('[data-flip]', share)!;
    let day = 11;
    return {
      pain: () => every(620, () => {
        day = day >= 48 ? 11 : day + 1;
        label.textContent = String(day);
        page.classList.remove('tick');
        page.getBoundingClientRect();
        page.classList.add('tick');
      }),
    };
  },

  /* Not mine. Not mine either. */
  who(share) {
    const mail = one('.wh-fly', share)!;
    const says = all('.wh-say', share);
    const subject = one('[data-fwd]', share)!;
    const slot = slotOf(mail);
    let shown = -1;
    const throwIt = blender((time, amount) => {
      if (amount === 0) {
        mail.style.transform = '';
        return;
      }
      const nth = Math.floor(time / 0.95);
      const way = time / 0.95 - nth;
      const forth = nth % 2 === 0;
      const x = forth ? mix(116, 190, way) : mix(190, 116, way);
      const y = 236 - 448 * way * (1 - way);
      moveTo(mail, mix(slot.x, x, amount), mix(slot.y, y, amount), (forth ? way : -way) * 360 * amount);
      says.forEach((say, i) => say.classList.toggle('is-on', amount > 0.5 && nth % 2 === i && way < 0.8));
      if (nth !== shown) {
        shown = nth;
        subject.textContent = Array((nth % 5) + 1).fill(subject.dataset.fwd).join(' ');
      }
    });
    return { pain: () => throwIt(1), relief: () => throwIt(0, 520) };
  },

  /* The same reply, typed by hand, again. Then a few words are enough. */
  questions(share) {
    const lines = all('[data-type]', share);
    const texts = lines.map((line) => line.textContent ?? '');
    const total = texts.join('').length;
    const words = one('[data-words]', share)!;
    const few = words.textContent ?? '';
    const typed = (text: string, at: number) => text.slice(0, Math.max(0, at)) + (at >= 0 && at < text.length ? '|' : '');
    return {
      pain() {
        let at = 0;
        let wait = 0;
        const stop = every(42, () => {
          if (wait > 0) {
            wait -= 1;
            if (wait === 0) at = 0;
            return;
          }
          at += 1;
          let before = 0;
          lines.forEach((line, i) => {
            line.textContent = typed(texts[i]!, at - before);
            before += texts[i]!.length;
          });
          if (at >= total) wait = 26;
        });
        return () => {
          stop();
          lines.forEach((line, i) => (line.textContent = texts[i]!));
        };
      },
      relief() {
        let at = -17;
        words.textContent = '|';
        const stop = every(70, () => {
          at += 1;
          if (at > 0) words.textContent = typed(few, at);
          if (at >= few.length) stop();
        });
        return () => {
          stop();
          words.textContent = few;
        };
      },
    };
  },
};
