import { getCollection } from 'astro:content';
import { articlesIn, localeOfEntry, slugOf, addressOf, type Article } from '../data/articles';
import { config } from '../config';
import { locales, wordsFor } from '.';
import type { Alternate } from './alternates';
import { localeParam } from './paths';
import type { PageKey } from './en/slugs';

/** Whether two articles say the same thing in two languages: the same habit and client, or the same file. */
const same = (a: Article, b: Article) =>
  a.data.habit === b.data.habit && a.data.client === b.data.client && (a.data.habit !== undefined || slugOf(a) === slugOf(b));

/** An article in every language that has it. */
export async function translationsOf(article: Article): Promise<Alternate[]> {
  const written = await getCollection('articles', ({ data }) => config.showDrafts || data.status === 'published');
  return written.filter((other) => same(article, other)).map((other) => ({ locale: localeOfEntry(other), path: addressOf(other) }));
}

/** The paths of the articles that stand under a page, in every language. */
export async function articlePaths<P extends Record<string, string>>(under: PageKey, which: (article: Article) => boolean, params: (article: Article) => P) {
  const paths = await Promise.all(locales.map(async (locale) =>
    (await articlesIn(locale)).filter(which).map((article) => ({
      params: { locale: localeParam(locale), [under]: wordsFor(locale).slugs[under], ...params(article) },
      props: { article },
    }))));
  return paths.flat();
}
