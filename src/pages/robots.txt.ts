import type { APIContext } from 'astro';
import { config } from '../config';

/* A page that is not to be found says noindex itself, and a robot has to be let in to read that. Forbidden too, so
   that a site still being prepared is not crawled at all. */
export const GET = ({ site }: APIContext) =>
  new Response(config.indexable ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL(`${config.root}sitemap-index.xml`, site)}\n` : 'User-agent: *\nDisallow: /\n');
