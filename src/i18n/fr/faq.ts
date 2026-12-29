import type { faq as english, questions as englishQuestions } from '../en/faq';

export const faq: typeof english = {
  title: 'Questions fréquentes',
  description: 'Quelles boîtes mail connecter, ce que l’IA lit, où sont vos données et comment partir : les réponses sur Klaro Inbox.',
  scrawl: 'Des questions avant de ranger les chaises ?',
  heading: 'Les questions du fond de la salle.',
  lead: 'Des réponses simples. Ouvrez celles qui vous intéressent.',
  themes: { mail: 'Vos emails', ai: 'L’IA', data: 'Vos données', help: 'Le prix et l’aide' },
};

export const questions: typeof englishQuestions = (to, prices, contact) => [
  { theme: 'mail', doubt: true, question: 'On a déjà une boîte partagée, ça ne suffit pas ?', answer: '« Tu lui as répondu ? »<br>« Non, je croyais que c’était toi. »<br>Si vous entendez ça au bureau, non, ça ne suffit pas. Dans Klaro Inbox, on voit qui s’occupe de chaque email et lesquels attendent encore. Vous gardez votre boîte Gmail ou Outlook.' },
  { theme: 'mail', question: 'Quelles boîtes mail je peux connecter ?', answer: 'Gmail, Outlook et Microsoft 365, en vous connectant chez Google ou Microsoft, donc sans nous donner de mot de passe. Les autres boîtes marchent aussi, avec leur adresse et leur mot de passe (IMAP et SMTP).' },
  { theme: 'mail', question: 'Qu’est-ce qui change dans ma boîte mail ?', answer: 'Rien. Elle reste où elle est. Klaro Inbox lit le dossier que vous avez choisi et envoie vos réponses depuis votre adresse. Si vous répondez depuis votre messagerie habituelle, Klaro Inbox le voit aussi.' },
  { theme: 'mail', question: 'C’est pour une personne ou pour une équipe ?', answer: 'Les deux. Tout seul, vous êtes le seul à voir vos boîtes mail. En équipe, vous partagez les boîtes comme contact@ ou info@, et chacun garde ses boîtes personnelles pour lui.' },
  { theme: 'ai', question: 'Est-ce que l’IA lit tous mes emails ?', answer: 'Non. Elle reçoit un email quand vous lui demandez une réponse. En équipe, votre administrateur peut aussi lui demander de préparer des réponses à l’avance.' },
  { theme: 'ai', question: 'Est-ce que l’IA trie mes emails ?', answer: 'Non, ce sont des règles. Vous pouvez les lire, les modifier et les supprimer.' },
  { theme: 'ai', doubt: true, question: 'Est-ce qu’un email peut partir sans moi ?', answer: 'Non. Tant que vous n’avez pas cliqué sur « Envoyer », c’est un brouillon.' },
  { theme: 'data', question: 'Où sont mes données ?', answer: 'Sur des serveurs en Europe. Klaro Inbox est conforme au RGPD et au règlement européen sur l’IA.' },
  { theme: 'data', question: 'Combien de temps vous gardez mes emails ?', answer: 'Vos emails restent toujours accessibles dans votre boîte mail, on n’y touche pas. Dans Klaro Inbox, leur contenu est visible pendant 30 jours.' },
  { theme: 'data', doubt: true, question: 'Est-ce que je peux partir ?', answer: 'Oui. Si vous supprimez votre compte, vos boîtes personnelles sont déconnectées et on efface ce qu’on avait gardé. Vos emails restent dans votre boîte mail.' },
  { theme: 'help', question: 'Combien ça coûte ?', answer: `${prices ? `Tout seul, ${prices.alone} par mois. En équipe, ${prices.team} par mois et par personne qui répond aux emails. Vous essayez 14 jours gratuitement, sans carte bancaire et sans engagement.` : 'Les prix arrivent bientôt. Vous payez par mois et par personne qui répond aux emails.'} Tout est sur la <a href="${to.pricing}">page Tarifs</a>.` },
  { theme: 'help', doubt: true, question: 'Qui m’aide si je suis bloqué ?', answer: `Nous. Écrivez-nous à <a href="mailto:${contact.email}">${contact.email}</a>${contact.booking ? ` ou <a href="${contact.booking}">prenez rendez-vous</a>` : ''}.` },
  { theme: 'help', question: 'Est-ce qu’il y a une application mobile ?', answer: 'Non, mais il y a une version mobile, à ouvrir dans le navigateur de votre téléphone.' },
  { theme: 'help', question: 'Quelle différence avec Klaro Cards ?', answer: 'Klaro Inbox s’occupe de vos emails, Klaro Cards de vos projets. Les deux viennent de la même équipe.' },
];
