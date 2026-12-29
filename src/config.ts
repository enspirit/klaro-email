import * as env from 'astro:env/server';

/* What the site was built with, under the names the pages use. Only this file reads the environment. */
export const config = {
  /** The path the site stands under, between slashes: / unless SITE_URL has one. */
  root: `${import.meta.env.BASE_URL}/`.replace(/\/+$/, '/'),
  indexable: env.SITE_INDEXABLE,
  showDrafts: env.SHOW_DRAFTS,
  signupUrl: env.SIGNUP_URL,
  klaroCardsUrl: env.KLARO_CARDS_URL,
  enspiritUrl: env.ENSPIRIT_URL,
  contactEmail: env.CONTACT_EMAIL,
  bookingUrl: env.BOOKING_URL,
  contact: { email: env.CONTACT_EMAIL, booking: env.BOOKING_URL },
  prices: { alone: env.PRICE_ALONE, team: env.PRICE_TEAM, currency: env.PRICE_CURRENCY },
  offersOwnServer: env.OFFER_OWN_SERVER,
};

/** Whether both prices are known. */
export const priced = config.prices.alone !== undefined && config.prices.team !== undefined;
