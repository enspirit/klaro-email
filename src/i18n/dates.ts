import { localeOf } from '.';

/** A date as a language writes it. */
export const dateIn = (current: string | undefined, date: Date): string =>
  new Intl.DateTimeFormat(localeOf(current), { dateStyle: 'long', timeZone: 'UTC' }).format(date);
