import { all, onPhone, phone, press } from './dom';

/** Several screens for one thing: one at a time, and always one that this width has. */
export function chooseScreens(): void {
  for (const group of all('[data-screens]')) {
    const names = all('[aria-pressed]', group);
    const screens = all('[data-screen]', group);
    let chosen = 0;
    const choose = (i: number) => {
      chosen = i;
      screens.forEach((screen, k) => screen.classList.toggle('is-off', k !== i));
      names.forEach((name, k) => press(name, k === i));
    };
    names.forEach((name, i) => name.addEventListener('click', () => choose(i)));
    onPhone(() => {
      const has = (screen: HTMLElement | undefined) => screen && !(phone.matches && screen.classList.contains('only-wide'));
      choose(has(screens[chosen]) ? chosen : screens.findIndex(has));
    });
  }
}
