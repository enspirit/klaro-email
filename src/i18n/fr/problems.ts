/** What bothers people about email, in the voice of one person and of a team, and its short name in the agenda. */
import type { problems as english } from '../en/problems';

export const problems: typeof english = {
  unread: { short: 'Non lus', alone: 'J’ai des centaines d’emails non lus.', team: null },
  who: { short: 'Destinataire', alone: null, team: 'On se transfère les emails et on ne sait plus qui doit répondre.' },
  questions: { short: 'Répétitions', alone: null, team: 'On retape les mêmes réponses toute la journée.' },
  noise: { short: 'Newsletters', alone: 'Je rate des emails au milieu des newsletters.', team: 'On rate des emails de clients au milieu des newsletters.' },
  mailboxes: { short: 'Boîtes mail', alone: 'Je jongle entre plusieurs boîtes mail.', team: null },
  answer: { short: 'Oublis', alone: 'J’oublie de répondre à des emails importants.', team: 'On croyait que quelqu’un avait répondu.' },
  followup: { short: 'Relances', alone: 'J’oublie de relancer quand on ne me répond pas.', team: 'On a envoyé un devis et on a oublié de relancer.' },
  todos: { short: 'Tâches', alone: 'Je m’envoie des emails pour ne rien oublier.', team: 'On s’envoie des emails pour ne rien oublier.' },
};
