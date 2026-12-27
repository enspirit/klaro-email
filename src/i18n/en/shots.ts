/** The screens of the product: what each shows, for who does not see it, and its caption. */
export const shots = {
  board: {
    alt: 'Klaro Inbox, the board Work as a kanban: columns New, Open, Pending and Solved, each holding conversations as cards with the sender, the subject, the first lines and a label They wrote last or We wrote last. Nothing is marked unread. The menu counts the conversations of each step.',
    caption: 'The board: every conversation is a card. The numbers count conversations, not unread emails.',
  },
  aside: {
    alt: 'Klaro Inbox, the board Set aside: seven conversations, each labelled Newsletter or Notification, and a newsletter open beside the list with its Type, Newsletter, given by a rule. The menu lists the board Work, 22 conversations, and the board Set aside, 7, split into Newsletter 3 and Notification 4.',
    caption: 'Newsletters and notifications arrive on their own board, already sorted.',
  },
  'aside-rules': {
    alt: 'Klaro Inbox, Sorting rules, When a conversation starts: what a person wrote lands in New as From a person; newsletters and what a machine sent land in Solved, as Newsletter and as Notification.',
    caption: 'The rules that do the sorting.',
  },
  mailboxes: {
    alt: 'Klaro Inbox, the board Work as a kanban, with conversations in New, Open, Pending and Solved. A card shows the sender, the subject, the first lines and, at its foot, the mailbox it arrived in: billing, contact or claire.',
    caption: 'One board for 3 mailboxes. Each card says where the email comes from.',
  },
  'mailboxes-filter': {
    alt: 'Klaro Inbox, the board Work with its filters open on Arrived in: contact@alder.example, billing@alder.example, which is ticked, and claire@alder.example. Behind the filters, the board shows only what arrived in billing.',
    caption: 'A filter to show only one mailbox, here billing.',
  },
  'mailboxes-list': {
    alt: 'Klaro Inbox, Connected accounts: contact@alder.example and billing@alder.example, both marked Shared, and claire@alder.example, each watching its Inbox.',
    caption: 'The 3 mailboxes: 2 shared with the team, 1 personal.',
  },
  'turn-rule': {
    alt: 'Klaro Inbox, Sorting rules, When someone writes, with the rule open: when it stands in Pending or Solved, with no other condition, then, in Klaro Inbox, it goes to Open.',
    caption: 'When someone writes to you, the email moves to Open by itself, with those waiting for your answer.',
  },
  'chase-rule': {
    alt: 'Klaro Inbox, Sorting rules, When a conversation rests, with the rule open: when a conversation rests in Pending and is quiet for 7 days, only if its Category is Quote, then, in Klaro Inbox, it goes to Open.',
    caption: 'The rule: a quote with no answer for 7 days goes back to Open.',
  },
  'split-person': {
    alt: 'Klaro Inbox, the board Work narrowed to Sam Keller: the conversations Sam takes, in New, Open, Pending and Solved. The menu splits Work into Undecided 6, Claire Martin 5 and Sam Keller 11.',
    caption: 'The board by person. Here, Sam’s emails.',
  },
  'split-category': {
    alt: 'Klaro Inbox, the board Work split by category: a card carries Question, Problem, Request or Billing, and the menu lists a part for each: Undecided 6, Question 6, Problem 3, Request 6 and Billing 1.',
    caption: 'The same board, by subject.',
  },
  'split-rules': {
    alt: 'Klaro Inbox, Sorting rules, When a conversation starts: a subject with invoice, refund or payment gives Sam and Billing; a subject with quote, proposal or offer gives Claire and Request; an address at lakesidehealth.example gives Claire.',
    caption: 'A word of the subject or the address of the client is enough to send the email to the right person.',
  },
  replies: {
    alt: 'Klaro Inbox, the Writing page: six ready replies, among them Answer to a question, Reply to a problem, Reply to a request and Reply about billing, each tied to its category, and the choice of when the AI writes a proposal.',
    caption: 'The ready replies: one per subject, and 2 general ones.',
  },
  draft: {
    alt: 'Klaro Inbox, a reply being written to Helen Fontaine: the draft written with the ready reply stands in the editor, above the buttons Send, Attach and Discard draft.',
    caption: 'A prepared answer. It waits for you to click “Send”.',
  },
  decide: {
    alt: 'Klaro Inbox, the step New: five conversations, each labelled They wrote last. Beside the list, the product says what New is: new conversations nobody has decided about yet. Open the ones that ask for something, or discard them.',
    caption: 'The step New: the emails nothing has been decided about yet.',
  },
  turn: {
    alt: 'Klaro Inbox, the step Open: six conversations, each labelled They wrote last. Beside the list, the product says what Open is: conversations in which it is our turn.',
    caption: 'The step Open: all the emails you need to answer.',
  },
  important: {
    alt: 'Klaro Inbox, the board Work narrowed to its part Client: the conversations of clients in New, Open, Pending and Solved, two of them marked High. The menu splits Work into Client 14, Prospect 3 and Supplier 5.',
    caption: 'The board by type of contact: clients, prospects, suppliers.',
  },
  loop: {
    alt: 'Klaro Inbox, a conversation named Login loop on the learning platform, open over the board Work: its path New, Open, Pending, Solved with Open lit, its Type, From a person, and its three emails, two from Aiko Tanaka and one from Sam Keller, above a Reply button.',
    caption: '3 emails, one card. It stays open until it is sorted.',
  },
  'start-organisation': {
    alt: 'Klaro Inbox, Create an organisation: the name of the organisation, your name, your email and a password, beside the tagline Your company runs on email? Fine. Let’s make it nicer, and what Klaro Inbox guarantees.',
    caption: 'It all starts here.',
  },
  'start-question': {
    alt: 'Klaro Inbox, step 1 of 4, Say what bothers you: What bothers you about email? In my team is chosen and three of six lines are ticked.',
    caption: 'The question, as the product asks it.',
  },
  'start-proposal': {
    alt: 'Klaro Inbox, step 2 of 4, See what we propose: a choice of steps with Support desk chosen, the properties Type, Who, Priority and Category ticked, and a sketch of the board with a lane for Claire, one for Sam and one for Nobody yet.',
    caption: 'The proposal: the steps and a preview of the board.',
  },
  'start-mailbox': {
    alt: 'Klaro Inbox, step 3 of 4, Connect a mailbox: where the mailbox is hosted, its email address and password, and a Test and connect button.',
    caption: 'You connect a mailbox with its address and password.',
  },
  'start-folder': {
    alt: 'Klaro Inbox, step 4 of 4, Choose the folder to watch: the mailbox is connected, Inbox is selected among its folders, and the emails of the last 30 days will be fetched.',
    caption: 'One folder to follow, and how far back we go.',
  },
  'start-boards': {
    alt: 'Klaro Inbox on arrival: the menu lists the board Work, 21 conversations, split into Undecided, Question, Problem, Request and Billing, and the board Set aside, 7 conversations, split into Newsletter, Receipt and Notification. Work is open as a kanban with conversations in New, Open and Pending.',
    caption: 'In the end: one board for work, one for the rest.',
  },
};

/** The one detail of the product that shows each habit on a phone: what it is, and what it proves, in a line or two. */
export const closeUps = {
  loop: {
    alt: 'A conversation in Klaro Inbox: its path New, Open, Pending, Solved, with Open lit, above its three emails.',
    caption: '3 emails, one conversation. It stays open until it is sorted.',
  },
  turn: {
    alt: 'Two columns of a board: in Open every card says They wrote last, in Pending every card says We wrote last.',
    caption: 'They wrote last: our turn. We wrote last: theirs.',
  },
  chase: {
    alt: 'A sorting rule: when a conversation stands in Pending for 7 days, only if it is a quote, then it goes to Open.',
    caption: 'A quote with no answer for 7 days comes back to you.',
  },
  aside: {
    alt: 'The board Set aside: each conversation is labelled Notification or Newsletter.',
    caption: 'These emails are not waiting for an answer. They have a board of their own.',
  },
  decide: {
    alt: 'The steps of a conversation, with their counts: New 5, Open 7, Pending 4, Solved 11, Discarded 2. Beside them, the cards of New.',
    caption: 'You have 5 emails left to deal with, instead of hundreds of unread.',
  },
  important: {
    alt: 'The board Work narrowed to clients. Two cards are marked High.',
    caption: 'Only the clients, and the urgent ones first.',
  },
  desk: {
    alt: 'Cards of one board, each with the mailbox it arrived in: claire, billing or contact.',
    caption: 'One board, 3 mailboxes. Each card says where it comes from.',
  },
  split: {
    alt: 'The menu splits the board Work into Undecided 6, Claire Martin 5 and Sam Keller 11.',
    caption: '5 for Claire, 11 for Sam, and 6 to take.',
  },
  once: {
    alt: 'The ready replies of an organisation: a standard one, an acknowledgement, and one for a question, a problem, a request and billing.',
    caption: 'The answers you send all the time, written once.',
  },
};
