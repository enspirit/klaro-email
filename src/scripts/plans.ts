import { all, onPhone, phone } from './dom';

/** What a plan holds is folded on a phone, and laid out on a wider screen. */
export function foldPlans(): void {
  onPhone(() => all<HTMLDetailsElement>('[data-plan]').forEach((more) => (more.open = !phone.matches)));
}
