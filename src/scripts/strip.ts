import { all, one } from './dom';

/** The bar that stays in sight offers the way in once the bar of the page, which has its own, has left the window. */
export function watchStrips(): void {
  const header = one('[data-header]');
  if (!header) return;
  new IntersectionObserver((entries) => {
    all('[data-strip]').forEach((strip) => strip.classList.toggle('is-alone', !entries.at(-1)!.isIntersecting));
  }).observe(header);
}
