import { all, one } from './dom';
import { visitor } from './visitor';

const cures = (element: HTMLElement): boolean => (element.dataset.cures ?? '').split(' ').some((key) => visitor.mine().includes(key as never));

/** The cure marks what the visitor ticked: the habits that cure it, and its words under each of them. */
export function markCures(): void {
  const slides = all('.slide[data-cures]');
  const tabs = all('[data-tabs] button');
  const note = one('[data-mine]');
  visitor.follow(() => {
    slides.forEach((slide, i) => {
      tabs[i]?.classList.toggle('is-mine', cures(slide));
      all('q[data-problem]', slide).forEach((said) => said.classList.toggle('is-mine', visitor.mine().includes(said.dataset.problem as never)));
    });
    if (note) note.hidden = !slides.some(cures);
  });
}

/** Where one starts, the habits that cure what was ticked are named. */
export function nameTicked(): void {
  const line = one('[data-ticked]');
  if (!line) return;
  const sentences: string[] = JSON.parse(line.dataset.ticked!);
  visitor.follow(() => {
    all('a[data-cures]', line).forEach((link) => (link.hidden = !cures(link)));
    const count = visitor.mine().length;
    line.hidden = count === 0;
    one('[data-ticked-say]', line)!.textContent = sentences[count - 1] ?? '';
  });
}
