import { globSync, readFileSync } from 'node:fs';

export const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
export const list = (pattern: string) => globSync(pattern, { cwd: new URL('..', import.meta.url) }).map(String).sort();
