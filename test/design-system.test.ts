import assert from 'node:assert/strict';
import { test } from 'node:test';
import { list, read } from './files.ts';

/* A drawing measures its text in the units of the drawing, not of the page. */
const inDrawing = (path: string) => path.includes('/scenes/');
const withoutComments = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, '');

const sheets = list('src/**/*.css').filter((path) => !path.endsWith('styles/tokens.css'));
const tokens = read('src/styles/tokens.css');
const defined = new Set([...tokens.matchAll(/(--[\w-]+):/g)].map(([, name]) => name!));

/** The declarations of a sheet that match, as "path: declaration". */
const breaches = (paths: string[], pattern: RegExp) =>
  paths.flatMap((path) => [...withoutComments(read(path)).matchAll(pattern)].map(([found]) => `${path}: ${found.trim()}`));

test('a colour is a token', () => {
  assert.deepEqual(breaches(sheets, /[\w-]+:[^;{}]*(#[0-9a-f]{3,8}\b|\b(rgb|hsl|oklch)a?\()[^;]*/gi), []);
  assert.deepEqual(breaches(list('src/**/*.astro'), /(fill|stroke|color|background)[=:]\s*"?(#[0-9a-f]{3,8}|rgba?\()/gi), []);
});

test('a font is a token', () => {
  assert.deepEqual(breaches(sheets, /font-family:(?!\s*(var\(--(font|hand)\)|inherit))[^;]*/g), []);
  assert.deepEqual(breaches(sheets, /font-stretch:(?!\s*var\()[^;]*/g), []);
});

test('a fixed size of text is a token', () => {
  const pages = sheets.filter((path) => !inDrawing(path));
  const onPaper = breaches(pages, /[^{}]*\{[^{}]*font-size:\s*[\d.]+px[^{}]*/g).filter((rule) => !/(text|closing__(hello|says))\s*\{/.test(rule));
  assert.deepEqual(onPaper, []);
});

test('a token that is used exists', () => {
  /* A component gives its own in a sheet, in a style attribute, or through place({ x, y }). */
  const code = list('src/**/*.{css,astro,ts}').map(read).join('\n');
  const placed = [...code.matchAll(/place\(\{(.*)\}\)/g)].flatMap(([, given]) => [...given!.matchAll(/\w+/g)].map(([name]) => `--${name}`));
  const local = new Set([...placed, ...[...code.matchAll(/(--[\w-]+)['"]?\s*[:,]/g)].map(([, name]) => name!)]);
  const used = sheets.flatMap((path) => [...withoutComments(read(path)).matchAll(/var\((--[\w-]+)/g)].map(([, name]) => name!));
  assert.deepEqual([...new Set(used)].filter((name) => !defined.has(name) && !local.has(name)), []);
});

test('a token that exists is used', () => {
  const all = list('src/**/*.{css,astro}').map(read).join('\n');
  assert.deepEqual([...defined].filter((name) => !all.includes(`var(${name})`) && !all.includes(`var(${name},`)), []);
});

test('the styles of a component are in the layer of components, beside it', () => {
  for (const path of sheets.filter((one) => !one.startsWith('src/styles/'))) {
    assert.match(withoutComments(read(path)).trim(), /^@layer components \{/, path);
    const folder = path.slice(0, path.lastIndexOf('/'));
    const name = path.slice(path.lastIndexOf('/') + 1);
    assert.ok(list(`${folder}/**/*.astro`).some((one) => read(one).includes(`${name}'`)) || name === 'StyleGuide.css', `${path} is imported by no component beside it`);
  }
  assert.deepEqual(list('src/**/*.astro').filter((path) => /<style(?! is:inline>@layer)/.test(read(path))), []);
});
