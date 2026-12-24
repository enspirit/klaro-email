/** What a chair costs. The amounts are not words: they are set where the site is built (.env.example). */
export const pricing = {
  title: 'Pricing',
  description: 'What Klaro Inbox costs: per person who answers email, per month, alone or in a team.',
  scrawl: 'About the dues.',
  heading: 'What a chair costs.',
  lead: 'A chair is counted per person who answers email, per month.',
  unset: '<strong>Prices are still to be set.</strong><span class="more"> The amounts below are left blank on purpose.</span>',
  came: 'I came',
  whatIsIn: 'What is in it',
  go: 'Get started',
  ask: 'Ask us',
  alone: {
    name: 'Me alone',
    unit: 'per month',
    lead: 'One person, and every mailbox they answer from.',
    list: [
      'Your mailboxes on the same boards: IMAP and SMTP, Gmail, Outlook',
      'A board proposed from what bothers you',
      'Rules that set newsletters, receipts and notifications aside',
      'Conversations that come back when someone replies, or after 7 days of silence',
      'Ready replies, and AI drafts that only you can send',
      'In English and in French',
    ],
  },
  team: {
    name: 'In my team',
    unit: 'per person, per month',
    lead: 'Everyone who answers email, on the same boards.',
    list: [
      'Everything in Me alone',
      'Shared mailboxes, such as contact@ or info@',
      'Colleagues join by invitation; administrators write the rules',
      'A Who property, and a lane of the board per member',
      'Ready replies shared by the whole organisation',
    ],
  },
  ownServer: {
    name: 'On your own server',
    lead: 'For organisations that must keep everything on their own machines.',
    note: 'Tell us what you need, and we will look at it together.',
  },
  foot: 'Whatever the chair: every AI request carries a zero-data-retention clause, and no email is sent without your confirmation. Hosted by us, your data does not leave servers in Europe.',
};
