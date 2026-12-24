import { all, calm, one } from './dom';

/** The word that turns, as on the sign-in page of Klaro Inbox. */
export function turnWords(): void {
  if (calm) return;
  for (const turning of all('[data-turning]')) {
    const words = all('.turning__word', turning);
    let at = 0;
    setInterval(() => {
      if (document.hidden) return;
      const next = (at + 1) % words.length;
      words.forEach((word, i) => (word.dataset.state = i === next ? 'current' : i === at ? 'leaving' : ''));
      at = next;
    }, 2600);
  }
}

/** The envelope at the door keeps counting. */
export function countUnread(): void {
  const count = one('[data-hero-count]');
  if (!count || calm) return;
  setInterval(() => {
    if (!document.hidden) count.textContent = String(Number(count.textContent) + 1);
  }, 2600);
}

/** The house rules are taped up when the visitor gets to the door. */
export function tapeRules(): void {
  for (const rules of all('[data-taped]')) {
    const taped = new IntersectionObserver((entries) => {
      if (!entries.at(-1)!.isIntersecting) return;
      rules.classList.add('is-seen');
      taped.disconnect();
    }, { threshold: 0.12 });
    taped.observe(rules);
  }
}
