import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
import { envSchema } from './env.schema';
import { defaultLocale, locales } from './src/i18n/locales';

/* The configuration needs two variables before astro:env exists. */
const { SITE_URL = 'http://localhost:4321', SITE_INDEXABLE } = loadEnv(process.env.NODE_ENV ?? '', process.cwd(), '');

if (SITE_INDEXABLE === 'true' && new URL(SITE_URL).hostname === 'localhost') {
  throw new Error('SITE_INDEXABLE is true and SITE_URL is still localhost: set the public address of the site.');
}

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'always',
  /* Spaces between inline elements are part of the text. */
  compressHTML: true,
  i18n: { defaultLocale, locales: [...locales], routing: { prefixDefaultLocale: false } },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/style-guide/'),
      ...(locales.length > 1 && { i18n: { defaultLocale, locales: Object.fromEntries(locales.map((l) => [l, l])) } }),
    }),
  ],
  env: { schema: envSchema, validateSecrets: true },
});
