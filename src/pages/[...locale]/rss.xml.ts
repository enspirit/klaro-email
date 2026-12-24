import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { addressOf, articlesIn } from '../../data/articles';
import { localeOf, locales, wordsFor } from '../../i18n';
import { localeParam } from '../../i18n/paths';

export const getStaticPaths = () => locales.map((locale) => ({ params: { locale: localeParam(locale) } }));

/** What was published, for who follows the blog. */
export async function GET({ params, site }: APIContext) {
  const locale = localeOf(params.locale);
  const { articles: { blog }, site: { name } } = wordsFor(locale);
  const published = (await articlesIn(locale)).filter(({ data }) => data.status === 'published');
  return rss({
    title: name,
    description: blog.description,
    site: site!,
    customData: `<language>${locale}</language>`,
    items: published.map((article) => ({
      title: article.data.title,
      description: article.data.description,
      pubDate: article.data.publishedOn!,
      link: addressOf(article),
    })),
  });
}
