/** Cuts the close-ups of src/data/closeUps.ts from the screens of each language that has them. Run it again when a
 *  screen is retaken: npm run close-ups. */
import { existsSync, mkdirSync, readdirSync } from 'node:fs';
import sharp from 'sharp';
import { closeUps } from '../src/data/closeUps.ts';

const shots = new URL('../src/assets/shots/', import.meta.url).pathname;

for (const language of readdirSync(shots)) {
  mkdirSync(`${shots}${language}/close`, { recursive: true });
  for (const [habit, { from, cut: [left, top, width, height] }] of Object.entries(closeUps)) {
    const screen = `${shots}${language}/${from}.png`;
    if (!existsSync(screen)) continue;
    await sharp(screen).extract({ left, top, width, height }).png().toFile(`${shots}${language}/close/${habit}.png`);
  }
}
