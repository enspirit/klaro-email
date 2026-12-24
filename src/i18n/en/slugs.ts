/** The address of each page, after the language. */
export const slugs = {
  cure: 'cure',
  getStarted: 'get-started',
  habits: 'habits',
  blog: 'blog',
  pricing: 'pricing',
  faq: 'faq',
  legalNotice: 'legal-notice',
  privacy: 'privacy',
  cookies: 'cookies',
  terms: 'terms',
};

export type PageKey = keyof typeof slugs;
