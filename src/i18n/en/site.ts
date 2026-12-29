/** What every page says: its bar, its foot, and the words its components share. */
export const site = {
  name: 'Klaro Inbox',
  tagline: "Your company runs on email? Fine. Let's make it nicer, smoother, smarter.",
  skip: 'Skip to the content',
  nav: {
    label: 'Main',
    chaos: 'The chaos',
    cure: 'The cure',
    pricing: 'Pricing',
    faq: 'FAQ',
    blog: 'Blog',
    getStarted: 'Get started',
  },
  foot: {
    label: 'All pages',
    product: 'Klaro Inbox',
    nine: 'The 9 habits',
    read: 'To read',
    legal: 'Small print',
    feed: 'RSS feed',
    by: 'by',
    engineered: 'Engineered by',
    habits: 'The habits, by hand',
    legalNotice: 'Legal notice',
    privacy: 'Privacy',
    cookies: 'Cookies',
    terms: 'Terms',
    languages: 'Languages',
    joke: 'No emails were harmed during this meeting. A few were finally answered.',
  },
  hello: 'HELLO',
  /** The trial, and the lowest price with it, once the prices are known. */
  offer: {
    /** The button of the bar (HTML). */
    tryIt: 'Try it<span class="more"> for free</span>',
    trial: '14 days free, no bank card.',
    from: (price: string) => `From ${price} per month, 14 days free, no bank card.`,
  },
  startBand: {
    title: 'Your turn.',
    text: 'Create your account. <span class="more">Come alone, or invite your colleagues afterwards.</span>',
    go: 'Try it for free',
  },
  shot: { enlarge: 'Enlarge', enlargeThis: 'Enlarge this screen:', enlarged: 'A screen of the product, enlarged', close: 'Close' },
  carousel: { slide: 'slide', of: 'of', howTo: 'slide sideways, or use the arrow keys', which: 'Which screen to show' },
  notFound: {
    title: 'Nobody by that name tonight.',
    description: 'This page does not exist.',
    text: 'The page you asked for is not in this room. It may have moved, or it was never invited.',
    back: 'Back to the meeting',
  },
};
