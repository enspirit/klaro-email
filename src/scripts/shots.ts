import { all, one, phone } from './dom';

/** A screen of the product opens at its full size, and closes on a press or on Escape. */
export function openShots(): void {
  const dialog = one<HTMLDialogElement>('[data-shot-dialog]');
  const picture = dialog && one<HTMLImageElement>('img', dialog);
  if (!dialog || !picture) return;

  for (const button of all('[data-shot]')) {
    button.addEventListener('click', () => {
      /* A screen taken on a phone is already at its size there. */
      if (phone.matches && button.closest('.shot--phone')) return;
      const shown = one<HTMLImageElement>('img', button)!;
      picture.src = button.dataset.shot!;
      picture.alt = shown.alt;
      picture.style.setProperty('--natural', shown.style.getPropertyValue('--natural'));
      one('[data-shot-caption]', dialog)!.textContent = button.dataset.caption ?? '';
      dialog.showModal();
      picture.parentElement?.scrollTo(0, 0);
    });
  }

  dialog.addEventListener('click', ({ target }) => {
    const pressed = target as Element;
    if (!pressed.closest('[data-bar]') || pressed.closest('[data-close]')) dialog.close();
  });
}
