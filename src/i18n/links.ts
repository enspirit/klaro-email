import { defaultLocale, localeOf, wordsFor, type Locale } from '.';
import { config } from '../config';
import { clients, type ClientKey } from '../data/clients';
import type { HabitKey } from '../data/habits';
import type { PageKey } from './en/slugs';

/* The addresses of the site, in a language. A slug is a word like another: each language has its own. */
const address = (locale: Locale, ...parts: string[]) =>
  config.root + [locale === defaultLocale ? '' : locale, ...parts].filter(Boolean).join('/') + (parts.length || locale !== defaultLocale ? '/' : '');

export function linksFor(current: string | undefined) {
  const locale = localeOf(current);
  const { slugs, habits } = wordsFor(locale);
  const at = (page: PageKey, ...rest: string[]) => address(locale, slugs[page], ...rest);
  return {
    home: address(locale),
    cure: at('cure'),
    getStarted: at('getStarted'),
    habits: at('habits'),
    blog: at('blog'),
    pricing: at('pricing'),
    faq: at('faq'),
    legalNotice: at('legalNotice'),
    privacy: at('privacy'),
    cookies: at('cookies'),
    terms: at('terms'),
    feed: address(locale) + 'rss.xml',
    /** The slide of a habit on the cure page. */
    cureOf: (habit: HabitKey) => `${at('cure')}#${habits[habit].slug}`,
    habit: (habit: HabitKey) => at('habits', habits[habit].slug),
    howTo: (habit: HabitKey, client: ClientKey) => at('habits', habits[habit].slug, clients[client].slug),
    post: (slug: string) => at('blog', slug),
  };
}

export type Links = ReturnType<typeof linksFor>;
