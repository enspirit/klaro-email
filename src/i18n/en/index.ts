import { articles } from './articles';
import { cure } from './cure';
import { faq, questions } from './faq';
import { habits } from './habits';
import { home } from './home';
import { legal } from './legal';
import { pricing } from './pricing';
import { problems } from './problems';
import { scenes } from './scenes';
import { shares } from './shares';
import { closeUps, shots } from './shots';
import { site } from './site';
import { slugs } from './slugs';
import { start } from './start';

/** Everything the site says in English. A string holding a tag is HTML; the classes "more" and "less" mark what a
 *  phone leaves out, and what only a phone says. */
export const en = {
  site, slugs, home, shares, scenes, problems, habits, shots, closeUps, cure, start, pricing, faq, questions, legal, articles,
};
