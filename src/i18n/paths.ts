import { defaultLocale, locales, wordsFor } from '.';
import type { PageKey } from './en/slugs';

/** The part of an address that says the language: nothing for the one at the root. */
export const localeParam = (locale: string) => (locale === defaultLocale ? undefined : locale);

/** getStaticPaths of a page that exists once per language: its file is named after its key, [cure].astro. */
export const pathsOf = (page: PageKey) => () =>
  locales.map((locale) => ({ params: { locale: localeParam(locale), [page]: wordsFor(locale).slugs[page] } }));
