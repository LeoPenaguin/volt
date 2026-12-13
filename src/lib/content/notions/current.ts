import type { Notion } from '../notions.ts'

export const current: Notion = {
  slug: 'courant',
  title: 'Le courant (ampère)',
  summary: 'Ce qui circule dans le circuit, compté comme le débit d’un tuyau.',
  scenes: [
    {
      id: 'what-flows',
      type: 'title',
      text: 'Le [[courant]], c’est l’électricité qui circule dans un [[circuit]]. Plus il en passe, plus le courant est fort.',
    },
    {
      id: 'counting',
      type: 'diagram',
      diagram: 'flow-rate',
      label: 'Un tuyau vertical barré d’un trait, où passent des gouttes, peu puis beaucoup.',
      steps: [
        'Un tuyau, et un trait tracé en travers. On compte ce qui passe le trait en une seconde.',
        'Peu de gouttes à chaque seconde : un petit débit. C’est un faible courant.',
        'Beaucoup de gouttes à chaque seconde : un gros débit. C’est un fort courant.',
      ],
    },
    {
      id: 'ampere',
      type: 'title',
      text: 'Ce débit d’électricité se mesure en [[ampere|ampères]]. Une lampe de bureau en demande moins de {1 A}, une bouilloire environ {10 A}.',
    },
    {
      id: 'same-everywhere',
      type: 'title',
      text: 'Dans une boucle simple, le courant est le même partout. Autant d’électricité entre dans l’ampoule qu’il en sort : elle ne le « mange » pas.',
      note: {
        label: 'Alors, que consomme l’ampoule ?',
        text: 'L’énergie que le courant transporte, pas le courant lui-même. Comme un moulin prend la force de l’eau sans la boire.',
      },
    },
    {
      id: 'what-sets-it',
      type: 'title',
      text: 'Le courant dépend de deux choses : ce qui pousse, et ce qui freine. La poussée, c’est [la tension](tension#push-is-voltage). Le frein, c’est la [[resistance|résistance]].',
      note: {
        label: 'La formule',
        text: 'Courant = tension ÷ résistance. En symboles : I = U ÷ R. Le I vient d’« intensité », l’autre nom du courant.',
      },
      home: 'Voir les notions',
    },
  ],
}
