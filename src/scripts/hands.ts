import { all } from './dom';
import { visitor } from './visitor';

/** The line by the empty chair counts the hands raised. */
export function countHands(): void {
  for (const line of all('[data-hands]')) {
    const sentences: string[] = JSON.parse(line.dataset.hands!);
    visitor.follow(() => (line.textContent = sentences[visitor.mine().length] ?? ''));
  }
}
