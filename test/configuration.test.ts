import assert from 'node:assert/strict';
import { test } from 'node:test';
import { list, read } from './files.ts';

const declared = [...read('env.schema.ts').matchAll(/^ {2}([A-Z_]+):/gm)].map(([, name]) => name!).sort();

test('.env.example describes every variable, and no other', () => {
  const described = [...read('.env.example').matchAll(/^([A-Z_]+)=/gm)].map(([, name]) => name!).sort();
  assert.deepEqual(described, declared);
});

test('only src/config.ts reads the environment', () => {
  const readers = list('src/**/*.{ts,astro}').filter((path) => /astro:env|import\.meta\.env|process\.env/.test(read(path)));
  assert.deepEqual(readers, ['src/config.ts']);
});

test('every variable is used by the configuration', () => {
  const code = read('src/config.ts') + read('astro.config.ts');
  assert.deepEqual(declared.filter((name) => !code.includes(name)), []);
});
