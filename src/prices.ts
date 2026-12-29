import { config, priced } from './config';
import { localeOf } from './i18n';

const formatter = (current: string | undefined) =>
  new Intl.NumberFormat(localeOf(current), { style: 'currency', currency: config.prices.currency, trailingZeroDisplay: 'stripIfInteger' });

/** An amount as the language writes it; a dash in its place while there is none. */
export const amount = (current: string | undefined, value: number | undefined) =>
  value === undefined
    ? formatter(current).formatToParts(0).filter(({ type }) => type !== 'fraction' && type !== 'decimal').map(({ type, value: part }) => (type === 'integer' ? ' —' : part)).join('')
    : formatter(current).format(value);

/** Both prices as the language writes them, or null while one is unknown. */
export const pricesFor = (current: string | undefined) =>
  priced ? { alone: amount(current, config.prices.alone), team: amount(current, config.prices.team) } : null;
