/* The languages of the site. To add one: its code here, its words in a folder beside en/, its articles in
   src/content/articles/. TypeScript then says what is missing (README, "Another language"). */
export const locales = ['en', 'fr'] as const;
export type Locale = (typeof locales)[number];

/** The language that stands at the root of the site; the others stand under their code: /fr/… */
export const defaultLocale: Locale = 'en';

/** What each language calls itself, in the footer. */
export const languageNames: Record<Locale, string> = { en: 'English', fr: 'Français' };
