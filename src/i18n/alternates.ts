import { locales, type Locale } from '.';
import { linksFor, type Links } from './links';

export interface Alternate {
  locale: Locale;
  path: string;
}

/** The same page in every language: alternatesOf((to) => to.pricing). */
export const alternatesOf = (address: (links: Links) => string): Alternate[] =>
  locales.map((locale) => ({ locale, path: address(linksFor(locale)) }));
