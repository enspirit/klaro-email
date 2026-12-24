import { all, calm, one, phone, setCurrent } from './dom';

/** The arrows, the tabs and the arrow keys slide a carousel; it takes the height of the slide it shows; and a slide
 *  has an address: its id. */
export function runCarousels(): void {
  for (const carousel of all('[data-carousel]')) run(carousel);
}

function run(carousel: HTMLElement): void {
  const track = one('[data-track]', carousel)!;
  const slides = [...track.children] as HTMLElement[];
  const list = one('[data-tabs]', carousel)!;
  const tabs = all('button', list);
  const previous = one<HTMLButtonElement>('[data-previous]', carousel)!;
  const next = one<HTMLButtonElement>('[data-next]', carousel)!;
  const now = one('[data-now]', carousel)!;
  const strip = one('[data-strip]');
  let at = 0;
  /* While it glides to a slide, the ones it passes are not the one it shows. */
  let aiming: number | null = null;
  let settle = 0;

  const fit = () => {
    const height = slides[at]!.offsetHeight;
    track.style.height = height ? `${height + track.offsetHeight - track.clientHeight}px` : '';
  };

  /* A screen shows whole: it gets the height the window leaves under the bar that stays in sight and what the slide
     says above it, with a line for its caption and the ways out under it. A phone scrolls instead. */
  const room = () => {
    if (!track.clientWidth) return;
    const top = carousel.getBoundingClientRect().top;
    for (const slide of slides) {
      const show = one('[data-show]', slide);
      if (phone.matches || !show) {
        slide.style.removeProperty('--room');
        continue;
      }
      const caption = all('figcaption', show).find((words) => words.offsetHeight > 2);
      const out = one('[data-out]', slide);
      const under = (caption ? caption.offsetHeight + 12 : 0) + (out ? out.offsetHeight + 10 : 0);
      const left = innerHeight - (strip?.offsetHeight ?? 0) - (show.getBoundingClientRect().top - top) - under - 14;
      slide.style.setProperty('--room', `${Math.max(300, Math.round(left))}px`);
    }
  };

  const show = (i: number) => {
    at = i;
    tabs.forEach((tab, k) => setCurrent(tab, k === i));
    previous.disabled = i === 0;
    next.disabled = i === slides.length - 1;
    now.textContent = String(i + 1);
    fit();
    const tab = tabs[i];
    if (tab) list.scrollTo({ left: tab.offsetLeft - list.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' });
  };

  const go = (wanted: number, atOnce = false) => {
    const i = Math.max(0, Math.min(slides.length - 1, wanted));
    aiming = i;
    clearTimeout(settle);
    settle = window.setTimeout(() => (aiming = null), 1600);
    track.scrollTo({ left: i * track.clientWidth, behavior: calm || atOnce ? 'instant' : 'smooth' });
    show(i);
  };

  /* Asked for by hand, a slide is brought whole into the window when its carousel stands lower. On a phone, where
     it is taller than the window, the names of the slides go to the top, and it is read from its first line. */
  const whole = () => {
    const { top } = carousel.getBoundingClientRect();
    if (phone.matches) {
      const by = list.getBoundingClientRect().top - (strip?.offsetHeight ?? 0) - 6;
      scrollBy({ top: by, behavior: calm ? 'instant' : 'smooth' });
      return;
    }
    if (top <= (strip?.offsetHeight ?? 0) + 6 || top + slides[at]!.offsetHeight + 40 <= innerHeight) return;
    carousel.scrollIntoView({ behavior: calm ? 'instant' : 'smooth', block: 'start' });
  };
  const choose = (i: number) => {
    go(i);
    whole();
  };

  /* The address of a slide shows its carousel, on that slide. */
  const open = () => {
    const i = slides.findIndex(({ id }) => id && id === decodeURIComponent(location.hash.slice(1)));
    if (i < 0) return;
    carousel.scrollIntoView({ behavior: 'instant', block: 'start' });
    go(i, true);
  };

  track.addEventListener('scroll', () => {
    if (!track.clientWidth) return;
    const i = Math.round(track.scrollLeft / track.clientWidth);
    if (aiming !== null) {
      if (i === aiming) aiming = null;
    } else if (i !== at) show(i);
  }, { passive: true });
  track.addEventListener('scrollend', () => (aiming = null));
  previous.addEventListener('click', () => choose(at - 1));
  next.addEventListener('click', () => choose(at + 1));
  tabs.forEach((tab, i) => tab.addEventListener('click', () => choose(i)));
  carousel.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    go(at + (event.key === 'ArrowRight' ? 1 : -1));
  });

  /* A slide changes height when its picture arrives, when another of its screens is chosen, and with the window;
     when the carousel changes width, it stays on the slide it shows. */
  let width = 0;
  const measure = () => {
    room();
    fit();
    if (track.clientWidth === width) return;
    width = track.clientWidth;
    if (aiming === null) track.scrollLeft = at * width;
  };
  const sizes = new ResizeObserver(measure);
  slides.forEach((slide) => sizes.observe(slide));
  addEventListener('resize', measure);
  addEventListener('hashchange', open);
  /* Once loaded, the browser goes to the slide itself, which hides the lines above it: it is brought back. */
  addEventListener('load', () => requestAnimationFrame(open));

  show(0);
  measure();
  open();
}
