import type { Notion } from '../notions.ts'

export const layers: Notion = {
  slug: 'etages',
  title: 'Les étages de l’électronique',
  summary: 'Du fil électrique au logiciel : cinq étages, chacun bâti sur celui du dessous.',
  scenes: [
    {
      id: 'not-the-same-floor',
      type: 'title',
      text: 'Une lampe de poche, un ventilateur, un téléphone. Tous marchent à l’électricité, mais pas au même étage.',
    },
    {
      id: 'five-floors',
      type: 'diagram',
      diagram: 'layers',
      label: 'Cinq étages empilés, de bas en haut : électrique, électromécanique, électronique, numérique, logiciel.',
      steps: [
        'En bas, l’électrique : des fils, une pile, une ampoule. Le [[courant]] passe, ou il ne passe pas.',
        'Au-dessus, l’électromécanique : le courant fait bouger quelque chose. Un moteur tourne, une sonnette sonne.',
        'Puis l’électronique : de petites pièces dosent le courant, au lieu de seulement l’allumer ou l’éteindre.',
        'Le numérique : des milliards d’interrupteurs minuscules, qui ne connaissent que deux états. Allumé, éteint.',
        'Tout en haut, le logiciel : une suite d’instructions qui dit au numérique quoi faire.',
      ],
    },
    {
      id: 'built-on-below',
      type: 'title',
      text: 'Chaque étage est fait de celui du dessous. Un téléphone contient aussi des fils, et un petit moteur : celui qui vibre.',
    },
    {
      id: 'everyday-floors',
      type: 'title',
      text: 'Une lampe de poche reste en bas. Un ventilateur monte d’un étage. Un téléphone les occupe tous.',
    },
    {
      id: 'scope',
      type: 'title',
      text: 'Volt explique en détail les trois premiers étages. Le numérique et le logiciel sont là pour situer, sans plus.',
      note: {
        label: 'Pourquoi s’arrêter là ?',
        text: 'Les deux derniers étages reposent sur les trois premiers. Les comprendre suffit pour ouvrir, réparer ou fabriquer la plupart des appareils.',
      },
      home: 'Voir les notions',
    },
  ],
}
