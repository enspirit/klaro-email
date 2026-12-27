import { envField } from 'astro/config';

/* Every variable the website reads, and nothing else reads one. All are read when the site is built, and all end
   up in public pages: there is no secret here, and none may be added. .env.example says the same for who fills
   them in; test/configuration.test.ts holds the two together.

   One that is empty never breaks the build: the page says what is still to come in its place. */
const text = () => envField.string({ context: 'server', access: 'public', optional: true });
const url = () => envField.string({ context: 'server', access: 'public', optional: true, url: true });
const number = () => envField.number({ context: 'server', access: 'public', optional: true, min: 0 });
const flag = (byDefault: boolean) => envField.boolean({ context: 'server', access: 'public', default: byDefault });

export const envSchema = {
  /* Where the site stands, and whether it may be found. */
  SITE_URL: envField.string({ context: 'server', access: 'public', url: true, default: 'http://localhost:4321' }),
  SITE_INDEXABLE: flag(false),
  SHOW_DRAFTS: flag(false),

  /* Where it leads. */
  SIGNUP_URL: url(),
  KLARO_CARDS_URL: url(),
  ENSPIRIT_URL: url(),
  CONTACT_EMAIL: text(),
  BOOKING_URL: url(),

  /* What it costs. */
  PRICE_ALONE: number(),
  PRICE_TEAM: number(),
  PRICE_CURRENCY: envField.string({ context: 'server', access: 'public', default: 'EUR', length: 3 }),
  OFFER_OWN_SERVER: flag(false),

};
