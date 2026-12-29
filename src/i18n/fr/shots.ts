/** The screens of the product: what each shows, and its caption. The screens themselves are still the English ones. */
import type { closeUps as englishCloseUps, shots as english } from '../en/shots';

export const shots: typeof english = {
  board: { alt: 'Écran de Klaro Inbox, en anglais. Le tableau : chaque conversation est une carte. Les chiffres comptent les conversations, pas les emails non lus.', caption: 'Le tableau : chaque conversation est une carte. Les chiffres comptent les conversations, pas les emails non lus.' },
  aside: { alt: 'Écran de Klaro Inbox, en anglais. Les newsletters et les notifications arrivent sur leur propre tableau, déjà triées.', caption: 'Les newsletters et les notifications arrivent sur leur propre tableau, déjà triées.' },
  'aside-rules': { alt: 'Écran de Klaro Inbox, en anglais. Les règles qui font le tri.', caption: 'Les règles qui font le tri.' },
  mailboxes: { alt: 'Écran de Klaro Inbox, en anglais. Un tableau pour 3 boîtes mail. Chaque carte dit d’où vient l’email.', caption: 'Un tableau pour 3 boîtes mail. Chaque carte dit d’où vient l’email.' },
  'mailboxes-filter': { alt: 'Écran de Klaro Inbox, en anglais. Un filtre pour n’afficher qu’une boîte mail, ici la facturation.', caption: 'Un filtre pour n’afficher qu’une boîte mail, ici la facturation.' },
  'mailboxes-list': { alt: 'Écran de Klaro Inbox, en anglais. Les 3 boîtes mail : 2 partagées avec l’équipe, 1 personnelle.', caption: 'Les 3 boîtes mail : 2 partagées avec l’équipe, 1 personnelle.' },
  'turn-rule': { alt: 'Écran de Klaro Inbox, en anglais. Quand on vous écrit, l’email se range tout seul dans « Open », avec ceux qui attendent votre réponse.', caption: 'Quand on vous écrit, l’email se range tout seul dans « Open », avec ceux qui attendent votre réponse.' },
  'chase-rule': { alt: 'Écran de Klaro Inbox, en anglais. La règle : un devis sans réponse depuis 7 jours revient dans « Open ».', caption: 'La règle : un devis sans réponse depuis 7 jours revient dans « Open ».' },
  'split-person': { alt: 'Écran de Klaro Inbox, en anglais. Le tableau par personne. Ici, les emails de Sam.', caption: 'Le tableau par personne. Ici, les emails de Sam.' },
  'split-category': { alt: 'Écran de Klaro Inbox, en anglais. Le même tableau, par sujet.', caption: 'Le même tableau, par sujet.' },
  'split-rules': { alt: 'Écran de Klaro Inbox, en anglais. Un mot du sujet ou l’adresse du client suffit pour envoyer l’email à la bonne personne.', caption: 'Un mot du sujet ou l’adresse du client suffit pour envoyer l’email à la bonne personne.' },
  replies: { alt: 'Écran de Klaro Inbox, en anglais. Les réponses types : une par sujet, et 2 générales.', caption: 'Les réponses types : une par sujet, et 2 générales.' },
  draft: { alt: 'Écran de Klaro Inbox, en anglais. Une réponse préparée. Elle attend que vous cliquiez sur « Send ».', caption: 'Une réponse préparée. Elle attend que vous cliquiez sur « Send ».' },
  decide: { alt: 'Écran de Klaro Inbox, en anglais. L’étape « New » : les emails pour lesquels rien n’est encore décidé.', caption: 'L’étape « New » : les emails pour lesquels rien n’est encore décidé.' },
  turn: { alt: 'Écran de Klaro Inbox, en anglais. L’étape « Open » : tous les emails auxquels vous devez répondre.', caption: 'L’étape « Open » : tous les emails auxquels vous devez répondre.' },
  important: { alt: 'Écran de Klaro Inbox, en anglais. Le tableau par type de contact : les clients, les prospects, les fournisseurs.', caption: 'Le tableau par type de contact : les clients, les prospects, les fournisseurs.' },
  loop: { alt: 'Écran de Klaro Inbox, en anglais. 3 emails, une seule carte. Elle reste ouverte jusqu’à ce que ce soit réglé.', caption: '3 emails, une seule carte. Elle reste ouverte jusqu’à ce que ce soit réglé.' },
  'start-organisation': { alt: 'Écran de Klaro Inbox, en anglais. Tout commence ici.', caption: 'Tout commence ici.' },
  'start-question': { alt: 'Écran de Klaro Inbox, en anglais. La question, telle que le produit la pose.', caption: 'La question, telle que le produit la pose.' },
  'start-proposal': { alt: 'Écran de Klaro Inbox, en anglais. La proposition : les étapes et un aperçu du tableau.', caption: 'La proposition : les étapes et un aperçu du tableau.' },
  'start-mailbox': { alt: 'Écran de Klaro Inbox, en anglais. On connecte une boîte mail avec son adresse et son mot de passe.', caption: 'On connecte une boîte mail avec son adresse et son mot de passe.' },
  'start-folder': { alt: 'Écran de Klaro Inbox, en anglais. Un dossier à suivre, et jusqu’où on remonte.', caption: 'Un dossier à suivre, et jusqu’où on remonte.' },
  'start-boards': { alt: 'Écran de Klaro Inbox, en anglais. À l’arrivée : un tableau pour le travail, un pour le reste.', caption: 'À l’arrivée : un tableau pour le travail, un pour le reste.' },
};

export const closeUps: typeof englishCloseUps = {
  loop: { alt: 'Écran de Klaro Inbox, en anglais. 3 emails, une conversation. Elle reste ouverte jusqu’à ce que ce soit réglé.', caption: '3 emails, une conversation. Elle reste ouverte jusqu’à ce que ce soit réglé.' },
  turn: { alt: 'Écran de Klaro Inbox, en anglais. Ils ont écrit en dernier : à nous. On a écrit en dernier : à eux.', caption: 'Ils ont écrit en dernier : à nous. On a écrit en dernier : à eux.' },
  chase: { alt: 'Écran de Klaro Inbox, en anglais. Un devis sans réponse depuis 7 jours revient vers vous.', caption: 'Un devis sans réponse depuis 7 jours revient vers vous.' },
  aside: { alt: 'Écran de Klaro Inbox, en anglais. Ces emails n’attendent pas de réponse. Ils ont leur propre tableau.', caption: 'Ces emails n’attendent pas de réponse. Ils ont leur propre tableau.' },
  decide: { alt: 'Écran de Klaro Inbox, en anglais. Il vous reste 5 emails à traiter, au lieu de centaines de non lus.', caption: 'Il vous reste 5 emails à traiter, au lieu de centaines de non lus.' },
  important: { alt: 'Écran de Klaro Inbox, en anglais. Seulement les clients, et les urgents en premier.', caption: 'Seulement les clients, et les urgents en premier.' },
  desk: { alt: 'Écran de Klaro Inbox, en anglais. Un tableau, 3 boîtes mail. Chaque carte dit d’où elle vient.', caption: 'Un tableau, 3 boîtes mail. Chaque carte dit d’où elle vient.' },
  split: { alt: 'Écran de Klaro Inbox, en anglais. 5 pour Claire, 11 pour Sam, et 6 à prendre.', caption: '5 pour Claire, 11 pour Sam, et 6 à prendre.' },
  once: { alt: 'Écran de Klaro Inbox, en anglais. Les réponses que vous envoyez tout le temps, écrites une fois.', caption: 'Les réponses que vous envoyez tout le temps, écrites une fois.' },
};
