/** What the scripts of the site share. */
export const all = <E extends Element = HTMLElement>(selector: string, within: ParentNode = document): E[] => [...within.querySelectorAll<E>(selector)];
export const one = <E extends Element = HTMLElement>(selector: string, within: ParentNode = document): E | null => within.querySelector<E>(selector);

/** Whether the visitor asked for less motion. */
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/** A phone is shown less: the same width as in the style sheets. */
export const phone = matchMedia('(max-width: 620px)');

/** Runs now, and each time the window becomes, or stops being, that of a phone. */
export function onPhone(run: () => void): void {
  phone.addEventListener('change', run);
  run();
}

export const press = (button: Element, on: boolean): void => button.setAttribute('aria-pressed', String(on));

export function setCurrent(element: Element, on: boolean, value = 'true'): void {
  if (on) element.setAttribute('aria-current', value);
  else element.removeAttribute('aria-current');
}

/** Runs once per frame at most, however often it is asked for. */
export function perFrame(run: () => void): () => void {
  let asked = false;
  return () => {
    if (asked) return;
    asked = true;
    requestAnimationFrame(() => {
      asked = false;
      run();
    });
  };
}
