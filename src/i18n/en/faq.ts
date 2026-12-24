import type { Links } from '../links';

export const faq = {
  title: 'Questions and answers',
  description: 'Which mailboxes, what the AI reads, where your data is, what happens when you leave: plain answers about Klaro Inbox.',
  scrawl: 'Any questions before we stack the chairs?',
  heading: 'Questions from the back of the room.',
  lead: 'Plain answers. Open the ones you came with.',
};

/** The questions and their answers. An answer may lead to a page. */
export const questions = (to: Links, priced: boolean) => [
  {
    question: 'Which mailboxes can I connect?',
    answer: 'Any mailbox that speaks IMAP and SMTP, Gmail and Google Workspace, Outlook and Microsoft 365. The last two connect by signing in at Google or at Microsoft (OAuth), without giving Klaro Inbox a password. For each mailbox you choose one folder, the inbox by default, and only that folder is fetched.',
  },
  {
    question: 'What happens to my mailbox?',
    answer: 'It stays where it is, with your mail provider. Klaro Inbox reads the folder you chose and sends your replies through the mailbox. What you send from your usual mail client is part of the conversation too.',
  },
  {
    question: 'Does the AI read all my email?',
    answer: 'No. Something is sent to the AI only when you ask it for a proposal. Checking typos or improving the style sends only the text you wrote, never the email you received. The administrators of an organisation may choose to have proposals prepared when mail is fetched, for the conversations a member has marked as yours to answer. Mail that nobody marked so never reaches the AI on its own.',
  },
  {
    question: 'Does the AI sort my email?',
    answer: 'No. Sorting is done by rules: plain lines that you can read, change and delete. No email is sent to the AI to be sorted, and the AI decides no property of a conversation.',
  },
  {
    question: 'Can something be sent without me?',
    answer: 'No. Whether a ready reply or the AI wrote it, nothing leaves until you confirm. Until then it waits as a draft.',
  },
  {
    question: 'Where is my data?',
    answer: 'On servers in Europe: your data does not leave them. Klaro Inbox is compliant with the GDPR and the EU AI Act, and every AI request requires a provider that keeps nothing and trains on nothing.',
  },
  {
    question: 'Is it for one person, or for a team?',
    answer: 'Both. Alone, you connect your own mailboxes, which only you see. In a team, everything lives in one organisation: colleagues join by invitation, and administrators connect shared mailboxes such as contact@ or info@, which every member reads and replies from. Signing in can require a second factor, a code from an app on your phone.',
  },
  {
    question: 'Which languages does it speak?',
    answer: 'The interface is in English and in French.',
  },
  {
    question: 'Can I leave?',
    answer: 'Yes. Deleting your account disconnects your personal mailboxes and erases what Klaro Inbox kept from them. The mailboxes themselves are not touched.',
  },
  {
    question: 'What does it cost?',
    answer: `${priced ? '' : 'Prices are still to be set. '}The <a href="${to.pricing}">pricing page</a> shows how they are counted: per person who answers email, per month.`,
  },
];
