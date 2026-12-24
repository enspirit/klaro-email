import type { ProblemKey } from '../data/problems';
import { all, calm, one } from './dom';
import { plays, type Play } from './scenes';

/** A share of the meeting: before or after, as the visitor chooses, and playing only while it is on screen. */
export interface Share {
  key: ProblemKey;
  element: HTMLElement;
}

export function runShares(): Share[] {
  return all('[data-share]').map((element) => {
    const key = element.dataset.share as ProblemKey;
    run(element, calm ? undefined : plays[key]?.(element));
    return { key, element };
  });
}

function run(element: HTMLElement, play: Play | undefined): void {
  const stage = one('[data-stage]', element)!;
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

  /* Choosing is watching: the scene comes into view, and the switch stays under the hand. */
  const bring = () => {
    const under = (strip?.offsetHeight ?? 0) + 12;
    const over = stage.getBoundingClientRect().bottom - innerHeight + 14;
    const by = Math.min(over, control.getBoundingClientRect().top - under);
    if (by > 24) scrollBy({ top: by, behavior: calm ? 'auto' : 'smooth' });
  };

  for (const choice of all<HTMLInputElement>('input', control)) {
    choice.checked = choice.value === 'before';
    choice.addEventListener('change', () => {
      touched = true;
      control.classList.remove('is-nudging');
      bring();
      show(choice.value === 'after');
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
  }

  show(false);
}
