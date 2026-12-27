import { defaultLocale, languageNames, locales, type Locale } from './locales';
import { en } from './en';
import { fr } from './fr';

/** What a language has to say: the shape of the English words. */
export type Words = typeof en;

const words: Record<Locale, Words> = { en, fr };

/** The language of a page, from what Astro knows of its address. */
export const localeOf = (current: string | undefined): Locale =>
  locales.find((locale) => locale === current) ?? defaultLocale;

/** The words of a page: wordsFor(Astro.currentLocale). */
export const wordsFor = (current: string | undefined): Words => words[localeOf(current)];

export { defaultLocale, languageNames, locales, type Locale };
