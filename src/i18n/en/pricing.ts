/** What a chair costs. The amounts are not words: they are set where the site is built (.env.example). */
export const pricing = {
  title: 'Pricing',
  description: 'The price of Klaro Inbox, per month and per person who answers email, alone or in a team.',
  scrawl: 'Let’s talk money.',
  heading: 'How much is a chair?',
  lead: 'You pay per person who answers email, every month.',
  unset: '<strong>Prices are coming soon.</strong>',
  free: 'No commitment, stop whenever you like.',
  /** On the plan that stands out. */
  pick: 'For your shared mailboxes',
  /** Above the questions one asks before paying. */
  doubts: 'Before you decide.',
  all: 'All the questions',
  came: 'I came',
  whatIsIn: 'What is in it',
  go: 'Try it for free',
  onQuote: 'Custom quote',
  ask: 'Let’s talk',
  book: 'Book a call',
  alone: {
    name: 'Me alone',
    unit: 'per month',
    lead: 'For one person, with all their mailboxes.',
    list: [
      'All your mailboxes on one board: Gmail, Outlook, or another',
      'A board ready to use, based on what bothers you',
      'Newsletters and notifications set aside',
      'Emails that come back when the client answers, or after 7 days of silence',
      'Your ready replies, and drafts written by the AI that only you can send',
      'In English and in French',
    ],
  },
  team: {
    name: 'In my team',
    unit: 'per person, per month',
    lead: 'For everyone who answers, on the same boards.',
    list: [
      'Everything in “Me alone”',
      'Your shared mailboxes, such as contact@ or info@',
      'Every email has an owner, and the whole team sees who',
      'The same ready replies for everyone',
      'You invite your colleagues, and administrators choose the rules',
    ],
  },
  ownServer: {
    name: 'With my own server',
    lead: 'For companies that must keep everything in-house.',
    note: 'Tell us what you need, and we look at it together.',
  },
  foot: 'The AI keeps nothing, and you are always the one who clicks “Send”. If we host your data, it stays on servers in Europe.',
};
