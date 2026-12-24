import assert from 'node:assert/strict';
import { test } from 'node:test';
import { locales } from '../src/i18n/locales.ts';
import { list, read } from './files.ts';

/* TypeScript holds the words of a language to the shape of the English ones. These hold what it does not see. */
test('every language has its legal pages', () => {
  for (const locale of locales) {
    assert.deepEqual(list(`src/content/legal/${locale}/*.md`).map((path) => path.split('/').at(-1)), ['cookies.md', 'legal-notice.md', 'privacy.md', 'terms.md'], locale);
  }
});

test('a text stands in the folder of a language of the site', () => {
  const folders = new Set(list('src/content/*/*/').concat(list('src/content/**/*.md')).map((path) => path.split('/')[3]!).filter((name) => name));
  assert.deepEqual([...folders].filter((name) => !(locales as readonly string[]).includes(name)), []);
});

test('no sentence is written in a component', () => {
  /* The 404 and the style guide speak English only. */
  const pages = list('src/{components,layouts,pages}/**/*.astro').filter((path) => !/style-guide|404/.test(path));
  const found = pages.flatMap((path) => {
    const markup = read(path).replace(/^---[\s\S]*?\n---/, '').replace(/<(script|style)[\s\S]*?<\/\1>/g, '').replace(/\{\/\*[\s\S]*?\*\/\}/g, '');
    return [...markup.matchAll(/>\s*([A-Z][\w']+(?: [\w',]+)+)[.!?]?\s*</g)].map(([, words]) => `${path}: ${words}`);
  });
  assert.deepEqual(found, ['src/components/layout/Footer.astro: Klaro Cards']);
});
