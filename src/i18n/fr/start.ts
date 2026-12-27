/** How one gets started. */
import type { start as english } from '../en/start';

export const start: typeof english = {
  title: 'Commencer avec Klaro Inbox',
  description: 'Créez votre compte, dites ce qui coince, connectez une boîte mail, et vos tableaux sont prêts.',
  pill: '4 étapes',
  heading: 'Comment on commence ?',
  lead: 'Vous dites ce qui vous coince, et Klaro Inbox vous propose vos tableaux. <span class="more">Ensuite, vous connectez une boîte mail et vous choisissez le dossier à suivre. </span>Toutes les images de cette page viennent du produit.',
  create: 'Créer mon compte',
  notYet: 'Les inscriptions ne sont pas encore ouvertes. Ça se passera ici.',
  ticked: [
    'Vous avez coché 1 problème sur l’accueil. Voici la solution :',
    'Vous avez coché 2 problèmes sur l’accueil. Voici les solutions :',
    'Vous avez coché 3 problèmes sur l’accueil. Voici les solutions :',
    'Vous avez coché 4 problèmes sur l’accueil. Voici les solutions :',
    'Vous avez coché 5 problèmes sur l’accueil. Voici les solutions :',
    'Vous avez coché 6 problèmes sur l’accueil. Voici les solutions :',
  ],
  carousel: 'Comment on commence : votre compte, puis 4 étapes',
  previous: 'Étape précédente',
  next: 'Étape suivante',
  guaranteesTitle: 'Ce que Klaro Inbox vous garantit',
  steps: [
    { badge: 'D’abord', tab: 'Votre compte', title: 'Créez votre compte', text: 'Le nom de votre entreprise, votre email et un mot de passe. Vous êtes l’administrateur, et vous invitez les autres quand vous voulez.' },
    { badge: '1', tab: 'Ce qui coince', title: 'Vous nous dites ce qui vous coince', text: 'Tout seul ou en équipe, vous cochez ce qui coince avec vos emails. Et c’est tout.' },
    { badge: '2', tab: 'Notre proposition', title: 'Vous validez ce qu’on propose', text: 'Selon vos réponses, Klaro Inbox prépare vos étapes, vos règles et vos réponses types. Vous pouvez tout ajuster, soit à la configuration, soit plus tard.' },
    { badge: '3', tab: 'Une boîte mail', title: 'Vous connectez une boîte mail', text: 'Avec Gmail ou Outlook, vous vous connectez chez Google ou Microsoft. Pour les autres, il faut l’adresse et le mot de passe.' },
    { badge: '4', tab: 'Le dossier', title: 'Vous choisissez le dossier', text: 'Un dossier par boîte mail, et jusqu’où on remonte dans le temps. On ne lit rien d’autre.' },
    { badge: 'Ensuite', tab: 'Vos tableaux', title: 'Et hop, vos tableaux sont prêts', text: 'Un tableau pour vos échanges avec vos clients, vos prospects et vos fournisseurs, un autre pour les newsletters et les notifications. Le premier s’affiche aussi par personne ou par sujet.' },
  ],
  guarantees: [
    { title: 'Des serveurs en Europe', text: 'Vos données restent sur des serveurs en Europe. Klaro Inbox est conforme au RGPD et au règlement européen sur l’IA.' },
    { title: 'L’IA ne conserve rien', text: 'On passe seulement par des fournisseurs qui ne gardent rien et qui n’entraînent rien avec vos emails.' },
    { title: 'Le strict nécessaire', text: 'L’IA reçoit un email quand vous le demandez, ou si votre administrateur l’a choisi. <span class="more">Elle ne trie rien.</span>' },
    { title: 'Rien n’est envoyé sans votre accord', text: 'C’est toujours vous qui cliquez sur « Envoyer ».' },
    { title: 'Vos accès sont chiffrés', text: 'Les mots de passe de vos boîtes mail sont chiffrés<span class="more"> dans la base de données (AES-256-GCM)</span>.' },
    { title: 'Chacun chez soi', text: 'Personne ne peut voir les données d’une autre organisation.' },
  ],
};
