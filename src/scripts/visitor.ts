import { problems, type ProblemKey, type Voice } from '../data/problems';

/* Who came, and what they ticked: kept for the time of a visit in the browser alone, so that the next pages can
   speak of it. The cookie policy says so by name. The layout reads "who" before anything is drawn. */
const KEY = 'klaro-inbox.visitor';
const root = document.documentElement;
const listeners: (() => void)[] = [];

function kept(): { who?: unknown; ticks?: unknown } {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? '{}') ?? {};
  } catch {
    return {};
  }
}

const before = kept();
let voice: Voice = before.who === 'alone' ? 'alone' : 'team';
const ticked = new Set<ProblemKey>(
  problems.map(({ key }) => key).filter((key) => Array.isArray(before.ticks) && before.ticks.includes(key)),
);

function changed(): void {
  root.dataset.who = voice;
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ who: voice, ticks: [...ticked] }));
  } catch {
    /* A browser that keeps nothing: the visit goes on without. */
  }
  listeners.forEach((listener) => listener());
}

export const visitor = {
  get who(): Voice {
    return voice;
  },
  /** The problems of who came, in the order of the sheet. */
  problems: (): ProblemKey[] => problems.filter(({ only }) => !only || only === voice).map(({ key }) => key),
  hasTicked: (key: string): boolean => ticked.has(key as ProblemKey),
  /** What they ticked, among those. */
  mine: (): ProblemKey[] => visitor.problems().filter((key) => ticked.has(key)),
  come(who: Voice): void {
    voice = who;
    changed();
  },
  tick(key: ProblemKey, on: boolean): void {
    if (on) ticked.add(key);
    else ticked.delete(key);
    changed();
  },
  /** Runs now, and after each change. */
  follow(listener: () => void): void {
    listeners.push(listener);
    listener();
  },
};
