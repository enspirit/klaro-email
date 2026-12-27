import type { Links } from '../links';

export const faq = {
  title: 'Questions and answers',
  description: 'Which mailboxes to connect, what the AI reads, where your data is and how to leave: the answers about Klaro Inbox.',
  scrawl: 'Any questions before we stack the chairs?',
  heading: 'Questions from the back of the room.',
  lead: 'Simple answers. Open the ones that interest you.',
};

/** The questions and their answers. An answer may lead to a page. */
export const questions = (to: Links, prices: { alone: string; team: string } | null, contact: { email?: string; booking?: string }) => [
  {
    question: 'Which mailboxes can I connect?',
    answer: 'Gmail, Outlook and Microsoft 365, by signing in at Google or Microsoft, so without giving us a password. Other mailboxes work too, with their address and password (IMAP and SMTP).',
  },
  {
    question: 'What happens to my mailbox?',
    answer: 'Nothing. It stays where it is. Klaro Inbox reads the folder you chose and sends your replies from your address. If you answer from your usual mail app, Klaro Inbox sees it too.',
  },
  {
    question: 'Does the AI read all my email?',
    answer: 'No. It receives an email when you ask it for an answer. In a team, your administrator can also ask it to prepare answers in advance.',
  },
  {
    question: 'Does the AI sort my email?',
    answer: 'No, rules do. You can read them, change them and delete them.',
  },
  {
    question: 'Can something be sent without me?',
    answer: 'No. Until you click “Send”, it is a draft.',
  },
  {
    question: 'Where is my data?',
    answer: 'On servers in Europe. Klaro Inbox is compliant with the GDPR and the EU AI Act.',
  },
  {
    question: 'How long do you keep my email?',
    answer: 'Your emails always stay in your own mailbox, we do not touch them. In Klaro Inbox, their content is visible for 30 days.',
  },
  {
    question: 'Is it for one person, or for a team?',
    answer: 'Both. Alone, you are the only one who sees your mailboxes. In a team, you share mailboxes such as contact@ or info@, and everyone keeps their personal mailboxes to themselves.',
  },
  {
    question: 'Is there a mobile app?',
    answer: 'No, but there is a mobile version: open it in the browser of your phone.',
  },
  {
    question: 'Who helps me if I am stuck?',
    answer: `We do. Write to us at <a href="mailto:${contact.email}">${contact.email}</a>${contact.booking ? ` or <a href="${contact.booking}">book a call</a>` : ''}.`,
  },
  {
    question: 'What is the difference with Klaro Cards?',
    answer: 'Klaro Inbox takes care of your emails, Klaro Cards of your projects. Both come from the same team.',
  },
  {
    question: 'Can I leave?',
    answer: 'Yes. If you delete your account, your personal mailboxes are disconnected and we erase what we had kept. Your emails stay in your mailbox.',
  },
  {
    question: 'What does it cost?',
    answer: `${prices ? `Alone, ${prices.alone} per month. As a team, ${prices.team} per month for each person who answers email. The first 14 days are free, without a bank card, and you can stop whenever you like. ` : 'Prices are still to be set. You pay per month, for each person who answers email. '}Everything is on the <a href="${to.pricing}">pricing page</a>.`,
  },
];
