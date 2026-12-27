/** The nine habits. A slug is the address of the habit's article: changing one breaks the links to it. */
import type { habits as english } from '../en/habits';

export const habits: typeof english = {
  aside: { name: 'Mettre le bruit à part', slug: 'mettre-le-bruit-a-part', move: 'Les newsletters et les notifications sortent de la boîte dès qu’elles arrivent.', limit: 'Le tri se fait par expéditeur ou au hasard. Les reçus se mélangent aux newsletters, et c’est vous qui tenez les règles à jour.', screens: ['Le résultat', 'Les règles'] },
  decide: { name: 'Décider tout de suite', slug: 'decider-tout-de-suite', move: 'Vous lisez un email, vous décidez tout de suite ce que vous en faites.', limit: 'Un email archivé est un email oublié : il ne reste aucune trace de votre décision.', screens: ['L’étape « Nouveau »', 'Le tableau'] },
  turn: { name: 'La balle est dans quel camp ?', slug: 'la-balle-est-dans-quel-camp', move: 'Soit c’est à nous de répondre, soit c’est à eux.', limit: 'Quand le client répond, rien ne change tout seul.', screens: ['À nous', 'La règle'] },
  chase: { name: 'Relancer à temps', slug: 'relancer-a-temps', move: 'Klaro Inbox vous rappelle les emails restés sans réponse.', limit: 'Il faut un rappel par email, créé à la main, et il sonne même si le client a répondu.', screens: [] },
  important: { name: 'Les clients d’abord', slug: 'les-clients-d-abord', move: 'L’ordre dépend de qui écrit : les clients en premier.', limit: 'On trie par expéditeur, pas par sujet.', screens: [] },
  desk: { name: 'Tout au même endroit', slug: 'tout-au-meme-endroit', move: 'Toutes vos boîtes mail arrivent sur un seul tableau.', limit: 'Pour une équipe, il faut une boîte partagée et un outil prévu pour ça.', screens: ['Un tableau', 'Une seule boîte', 'Les boîtes mail'] },
  split: { name: 'Se partager le travail', slug: 'se-partager-le-travail', move: 'Chaque email va à la bonne personne, selon le client ou le sujet.', limit: 'Personne d’autre ne voit qui a pris quoi.', screens: ['Par personne', 'Par sujet', 'Les règles'] },
  once: { name: 'Écrire une seule fois', slug: 'ecrire-une-seule-fois', move: 'On vous pose 2 fois la même question ? Gardez la réponse.', limit: 'Le texte est toujours le même, et chaque collègue a le sien.', screens: ['Les réponses types', 'Un brouillon'] },
  loop: { name: 'Aller jusqu’au bout', slug: 'aller-jusqu-au-bout', move: 'Une carte par conversation. Elle reste ouverte tant que ce n’est pas réglé.', limit: 'Quand on archive un email, la conversation disparaît, même si le client attend encore.', screens: [] },
};
