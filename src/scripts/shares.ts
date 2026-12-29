import type { ProblemKey } from '../data/problems';
import { all, calm, one } from './dom';
import { plays, type Play } from './scenes';

/** A share of the meeting: before or after, as the visitor chooses, and playing only while it is on screen. */
export interface Share {
  key: ProblemKey;
  element: HTMLElement;
}

/** The time to read a pain and to look at its drawing, in milliseconds. */
const READING = 7000;

export function runShares(): Share[] {
  return all('[data-share]').map((element) => {
    const key = element.dataset.share as ProblemKey;
    run(element, calm ? undefined : plays[key]?.(element));
    return { key, element };
  });
}

function run(element: HTMLElement, play: Play | undefined): void {
  const stage = one('[data-stage]', element)!;
  const words = one('[data-words-below]', element)!;
  const control = one('[data-switch]', element)!;
  const strip = one('[data-strip]');
  let live = false;
  let after = false;
  let touched = false;
  let stop: (() => void) | undefined;

  const start = (part: keyof Play) => {
    stop?.();
    stop = play?.[part]?.();
  };

  const show = (relieved: boolean) => {
    after = relieved;
    element.classList.toggle('is-pain', !after);
    if (live) start(after ? 'relief' : 'pain');
  };

  /* Choosing is watching: the whole share comes into view, its drawing and its words. Where it is taller than the
     window, it goes up until the switch is under the bar, and no further. */
  const bring = () => {
    const under = strip?.offsetHeight ?? 0;
    const top = element.getBoundingClientRect().top - under;
    const bottom = Math.max(...[stage, words].map((part) => part.getBoundingClientRect().bottom)) + 14;
    const over = Math.min(bottom - innerHeight, control.getBoundingClientRect().top - under - 12);
    const back = bottom - top - under <= innerHeight - under ? Math.min(0, top) : 0;
    const by = over > 0 ? over : back;
    if (Math.abs(by) > 8) scrollBy({ top: by, behavior: calm ? 'auto' : 'smooth' });
  };

  for (const choice of all<HTMLInputElement>('input', control)) {
    choice.checked = choice.value === 'before';
    choice.addEventListener('change', () => {
      touched = true;
      control.classList.remove('is-nudging');
      show(choice.value === 'after');
      bring();
    });
  }

  new IntersectionObserver((entries) => {
    const seen = entries.at(-1)!.isIntersecting;
    if (seen === live) return;
    live = seen;
    element.classList.toggle('is-live', live);
    if (!live) stop?.();
    else if (!after) start('pain');
  }, { threshold: 0.15 }).observe(stage);

  /* A switch nobody has touched nudges once, when its scene is well in view. Nothing more. */
  if (!calm) {
    const nudge = new IntersectionObserver((entries) => {
      if (touched || !entries.at(-1)!.isIntersecting) return;
      control.classList.add('is-nudging');
      nudge.disconnect();
    }, { threshold: 0.7 });
    nudge.observe(stage);

    /* A share nobody has touched shows its relief once the pain has been read, and stays there.
       The count starts again when the scene leaves the window before the end. */
    let reading: number | undefined;
    const relieve = new IntersectionObserver((entries) => {
      window.clearTimeout(reading);
      if (touched || !entries.at(-1)!.isIntersecting) return;
      reading = window.setTimeout(() => {
        if (touched) return;
        touched = true;
        relieve.disconnect();
        control.classList.remove('is-nudging');
        for (const choice of all<HTMLInputElement>('input', control)) choice.checked = choice.value === 'after';
        show(true);
      }, READING);
    }, { threshold: 0.7 });
    relieve.observe(stage);
  }

  show(false);
}
