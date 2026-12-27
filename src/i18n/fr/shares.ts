/** The meeting: who says each problem, what the room answers, and what Klaro Inbox does about it. */
import type { shares as english } from '../en/shares';

const one = (name: string, aside: string) => ({ name, said: name, hi: `Bonjour ${name} !`, aside, thanks: `Merci ${name}.` });

export const shares: typeof english = {
  unread: {
    alone: one('Claire', 'Claire dit des centaines. Tout le monde a compris des milliers.'),
    team: null,
    title: 'On ne compte plus les non lus, on regarde qui doit répondre.',
    body: 'Chaque conversation devient une carte. <strong>À nous</strong>, c’est à vous de répondre. <strong>À eux</strong>, vous attendez une réponse. <span class="more">Vos conversations existantes sont rangées pour vous, selon qui a écrit en dernier.</span>',
    chips: ['À trier', 'À nous', 'À eux', 'Fini'],
  },
  who: {
    alone: null,
    team: { name: 'le support', said: 'Le support', hi: 'Bonjour le support !', aside: 'Avant le 4e transfert, le client était parti voir ailleurs.', thanks: 'Merci le support.' },
    title: 'Chaque email a un responsable, et toute l’équipe le voit.',
    body: 'On voit qui s’occupe de quoi<span class="more"> et quels emails n’ont pas encore de responsable</span>. Plus besoin de se transférer les emails pour savoir.',
    chips: ['Qui : Claire', 'Qui : Sam', 'Qui : personne'],
  },
  questions: {
    alone: null,
    team: { name: 'les commerciaux', said: 'Les commerciaux', hi: 'Bonjour les commerciaux !', aside: '« Vous livrez le samedi ? » Oui, comme la semaine dernière.', thanks: 'Merci les commerciaux.' },
    title: 'La réponse est déjà préparée. Vous la relisez et vous l’envoyez.',
    body: 'Vos réponses types sont rangées par sujet. Vous tapez quelques mots et l’IA rédige le reste.',
    chips: ['Question', 'Problème', 'Demande', 'Facture'],
  },
  noise: {
    alone: one('Tom', 'Tout ça pour un webinaire qu’il n’a même pas regardé.'),
    team: { name: 'le 2e étage', said: 'Le 2e étage', hi: 'Bonjour le 2e étage !', aside: 'Tout ça pour un webinaire qu’on n’a même pas regardé.', thanks: 'Merci le 2e.' },
    title: 'Les newsletters et les notifications vont dans un tableau à part.',
    body: 'Des règles les reconnaissent dès qu’elles arrivent. Ce qu’une vraie personne a écrit reste devant vous.',
    chips: ['Newsletters', 'Reçus', 'Notifications'],
  },
  mailboxes: {
    alone: one('Sam', 'Sam ouvre 3 boîtes mail avant son café. Puis il rouvre la première, au cas où.'),
    team: null,
    title: 'Toutes vos boîtes mail arrivent sur un seul tableau.',
    body: 'Vous répondez depuis la bonne adresse, sans changer de fenêtre.',
    chips: ['info@', 'ventes@', 'moi@', 'un tableau'],
  },
  answer: {
    alone: one('Inès', 'L’email a une étoile, un drapeau, et il est marqué non lu. Il date d’il y a 11 jours.'),
    team: { name: 'la compta', said: 'La compta', hi: 'Bonjour la compta !', aside: 'C’est le client qui a fini par nous appeler.', thanks: 'Merci la compta.' },
    title: 'On voit tout de suite qui attend encore une réponse.',
    body: 'C’est la colonne <strong>À nous</strong>. Et si le client répond, même longtemps après, sa conversation y revient toute seule.',
    chips: ['À nous de répondre', 'Le client répond, l’email remonte'],
  },
  followup: {
    alone: one('Paul', 'Paul s’en est rendu compte quand le client avait déjà signé ailleurs.'),
    team: { name: 'l’équipe projet', said: 'L’équipe projet', hi: 'Bonjour l’équipe projet !', aside: 'Quand on s’en est rendu compte, le client avait déjà signé ailleurs.', thanks: 'Merci l’équipe projet.' },
    title: 'Sans réponse au bout de 7 jours, l’email remonte tout seul.',
    body: 'Vous n’avez rien à noter et aucun rappel à créer.',
    chips: ['En attente du client', '7 jours', 'À relancer'],
  },
  todos: {
    alone: one('Maud', 'Et Maud oublie de les lire.'),
    team: { name: 'tout le bureau', said: 'Tout le bureau', hi: 'Bonjour tout le bureau !', aside: 'Et on oublie de les lire.', thanks: 'Merci tout le monde.' },
    title: 'L’email devient une carte, avec une priorité et un responsable.',
    body: 'Elle avance d’étape en étape jusqu’à ce que ce soit fait.',
    chips: ['Priorité', 'Catégorie', 'Relation'],
  },
};
