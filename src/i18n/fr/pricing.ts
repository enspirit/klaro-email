/** What a chair costs. The amounts are not words: they are set where the site is built (.env.example). */
import type { pricing as english } from '../en/pricing';

export const pricing: typeof english = {
  title: 'Tarifs',
  description: 'Le prix de Klaro Inbox, par mois et par personne qui répond aux emails, tout seul ou en équipe.',
  scrawl: 'Parlons d’argent.',
  heading: 'Combien coûte une chaise ?',
  lead: 'Vous payez par personne qui répond aux emails, chaque mois.',
  unset: '<strong>Les prix arrivent bientôt.</strong>',
  free: 'Sans engagement, vous arrêtez quand vous voulez.',
  pick: 'Pour vos boîtes partagées',
  doubts: 'Avant de vous décider.',
  all: 'Toutes les questions',
  came: 'Je viens',
  whatIsIn: 'Ce qu’il y a dedans',
  go: 'Essayer gratuitement',
  onQuote: 'Sur devis',
  ask: 'On en parle',
  book: 'Prendre rendez-vous',
  alone: {
    name: 'Tout seul',
    unit: 'par mois',
    lead: 'Pour une personne, avec toutes ses boîtes mail.',
    list: [
      'Toutes vos boîtes mail sur un seul tableau : Gmail, Outlook, ou une autre',
      'Un tableau prêt à l’emploi, selon ce qui coince chez vous',
      'Les newsletters et les notifications mises à part',
      'Les emails qui reviennent quand le client répond, ou après 7 jours de silence',
      'Vos réponses types, et des brouillons écrits par l’IA que vous seul pouvez envoyer',
      'En français et en anglais',
    ],
  },
  team: {
    name: 'En équipe',
    unit: 'par personne et par mois',
    lead: 'Pour tous ceux qui répondent, sur les mêmes tableaux.',
    list: [
      'Tout ce qu’il y a dans « Tout seul »',
      'Vos boîtes partagées, comme contact@ ou info@',
      'Un responsable par email, et toute l’équipe le voit',
      'Les mêmes réponses types pour tout le monde',
      'Vous invitez vos collègues, et les administrateurs choisissent les règles',
    ],
  },
  ownServer: {
    name: 'Avec mon serveur',
    lead: 'Pour les entreprises qui doivent tout garder chez elles.',
    note: 'Dites-nous ce qu’il vous faut, on regarde ça ensemble.',
  },
  foot: 'L’IA ne conserve rien et c’est toujours vous qui cliquez sur « Envoyer ». Si nous hébergeons vos données, elles restent sur des serveurs en Europe.',
};
