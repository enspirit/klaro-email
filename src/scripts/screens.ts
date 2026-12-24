import { all, press } from './dom';

/** Several screens for one thing: one at a time. */
export function chooseScreens(): void {
  for (const group of all('[data-screens]')) {
    const names = all('[aria-pressed]', group);
    const screens = all('[data-screen]', group);
    const choose = (i: number) => {
      screens.forEach((screen, k) => screen.classList.toggle('is-off', k !== i));
      names.forEach((name, k) => press(name, k === i));
    };
    names.forEach((name, i) => name.addEventListener('click', () => choose(i)));
    choose(0);
  }
}
