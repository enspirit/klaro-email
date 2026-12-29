import type { Theme } from '../../data/themes';
import type { Links } from '../links';

export const faq = {
  title: 'Questions and answers',
  description: 'Which mailboxes to connect, what the AI reads, where your data is and how to leave: the answers about Klaro Inbox.',
  scrawl: 'Any questions before we stack the chairs?',
  heading: 'Questions from the back of the room.',
  lead: 'Simple answers. Open the ones that interest you.',
  themes: { mail: 'Your emails', ai: 'The AI', data: 'Your data', help: 'Price and help' },
};

/** A question, and what it is about. A doubt is one that stops somebody from paying: it stands under the prices too. */
export interface Question { theme: Theme; doubt?: boolean; question: string; answer: string }

/** The questions and their answers. An answer may lead to a page. */
export const questions = (to: Links, prices: { alone: string; team: string } | null, contact: { email?: string | undefined; booking?: string | undefined }): Question[] => [
  {
    theme: 'mail', doubt: true,
    question: 'We already share a mailbox. Is that not enough?',
    answer: '“Did you answer them?”<br>“No, I thought you did.”<br>If you hear that at the office, then no, it is not enough. In Klaro Inbox, you see who takes care of each email, and which ones are still waiting. You keep your Gmail or Outlook mailbox.',
  },
  {
    theme: 'mail',
    question: 'Which mailboxes can I connect?',
    answer: 'Gmail, Outlook and Microsoft 365, by signing in at Google or Microsoft, so without giving us a password. Other mailboxes work too, with their address and password (IMAP and SMTP).',
  },
  {
    theme: 'mail',
    question: 'What happens to my mailbox?',
    answer: 'Nothing. It stays where it is. Klaro Inbox reads the folder you chose and sends your replies from your address. If you answer from your usual mail app, Klaro Inbox sees it too.',
  },
  {
    theme: 'mail',
    question: 'Is it for one person, or for a team?',
    answer: 'Both. Alone, you are the only one who sees your mailboxes. In a team, you share mailboxes such as contact@ or info@, and everyone keeps their personal mailboxes to themselves.',
  },
  {
    theme: 'ai',
    question: 'Does the AI read all my email?',
    answer: 'No. It receives an email when you ask it for an answer. In a team, your administrator can also ask it to prepare answers in advance.',
  },
  {
    theme: 'ai',
    question: 'Does the AI sort my email?',
    answer: 'No, rules do. You can read them, change them and delete them.',
  },
  {
    theme: 'ai', doubt: true,
    question: 'Can something be sent without me?',
    answer: 'No. Until you click “Send”, it is a draft.',
  },
  {
    theme: 'data',
    question: 'Where is my data?',
    answer: 'On servers in Europe. Klaro Inbox is compliant with the GDPR and the EU AI Act.',
  },
  {
    theme: 'data',
    question: 'How long do you keep my email?',
    answer: 'Your emails always stay in your own mailbox, we do not touch them. In Klaro Inbox, their content is visible for 30 days.',
  },
  {
    theme: 'data', doubt: true,
    question: 'Can I leave?',
    answer: 'Yes. If you delete your account, your personal mailboxes are disconnected and we erase what we had kept. Your emails stay in your mailbox.',
  },
  {
    theme: 'help',
    question: 'What does it cost?',
    answer: `${prices ? `Alone, ${prices.alone} per month. As a team, ${prices.team} per month for each person who answers email. The first 14 days are free, without a bank card, and you can stop whenever you like. ` : 'Prices are still to be set. You pay per month, for each person who answers email. '}Everything is on the <a href="${to.pricing}">pricing page</a>.`,
  },
  {
    theme: 'help', doubt: true,
    question: 'Who helps me if I am stuck?',
    answer: `We do. Write to us at <a href="mailto:${contact.email}">${contact.email}</a>${contact.booking ? ` or <a href="${contact.booking}">book a call</a>` : ''}.`,
  },
  {
    theme: 'help',
    question: 'Is there a mobile app?',
    answer: 'No, but there is a mobile version: open it in the browser of your phone.',
  },
  {
    theme: 'help',
    question: 'What is the difference with Klaro Cards?',
    answer: 'Klaro Inbox takes care of your emails, Klaro Cards of your projects. Both come from the same team.',
  },
];
