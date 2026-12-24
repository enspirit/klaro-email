import { getCollection, type CollectionEntry } from 'astro:content';
import { config } from '../config';
import { clientKeys, type ClientKey } from './clients';
import type { HabitKey } from './habits';
import { localeOf, type Locale } from '../i18n';
import { linksFor } from '../i18n/links';

export type Article = CollectionEntry<'articles'>;

/** The language of a text: the first folder it stands in. */
export const localeOfEntry = ({ id }: { id: string }): Locale => localeOf(id.split('/')[0]);
/** Its last name: the slug of a post. */
export const slugOf = ({ id }: { id: string }): string => id.split('/').at(-1)!;

const when = ({ data }: Article) => data.publishedOn?.getTime() ?? Infinity;

/** The articles of a language, the latest first. A draft is one of them only where the site shows its drafts. */
export async function articlesIn(current: string | undefined): Promise<Article[]> {
  const locale = localeOf(current);
  const found = await getCollection('articles', (entry) => localeOfEntry(entry) === locale && (config.showDrafts || entry.data.status === 'published'));
  return found.sort((a, b) => when(b) - when(a) || a.data.title.localeCompare(b.data.title));
}

export const isHabit = ({ data }: Article) => Boolean(data.habit && !data.client);
export const isHowTo = ({ data }: Article) => Boolean(data.habit && data.client);
export const isPost = ({ data }: Article) => !data.habit;

/** The article of a habit, if it can be read. */
export const articleOf = async (habit: HabitKey, current: string | undefined): Promise<Article | undefined> =>
  (await articlesIn(current)).find((article) => isHabit(article) && article.data.habit === habit);

/** The how-tos of a habit that can be read, by mail client. */
export async function howTosOf(habit: HabitKey, current: string | undefined): Promise<Partial<Record<ClientKey, Article>>> {
  const written = (await articlesIn(current)).filter((article) => article.data.habit === habit);
  return Object.fromEntries(clientKeys.flatMap((key) => {
    const article = written.find(({ data }) => data.client === key);
    return article ? [[key, article]] : [];
  }));
}

/** The address of an article, from what it is. */
export function addressOf(article: Article): string {
  const links = linksFor(localeOfEntry(article));
  const { habit, client } = article.data;
  if (!habit) return links.post(slugOf(article));
  return client ? links.howTo(habit, client) : links.habit(habit);
}
