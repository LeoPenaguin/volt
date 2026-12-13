import type { Notion } from '../notions.ts'

export const alternating: Notion = {
  slug: 'continu-alternatif',
  title: 'Continu et alternatif (hertz)',
  summary: 'Un courant qui va toujours dans le même sens, ou qui va et vient cinquante fois par seconde.',
  scenes: [
    {
      id: 'two-ways',
      type: 'title',
      text: 'Le [[courant]] circule de deux façons : toujours dans le même sens, ou en changeant de sens sans arrêt.',
    },
    {
      id: 'direction',
      type: 'diagram',
      diagram: 'direction',
      label: 'Un fil où avancent des points, d’abord toujours dans le même sens, puis en allant et venant.',
      steps: [
        'Dans une pile, le courant va toujours dans le même sens. C’est le courant [[continu]].',
        'Dans une prise, il change de sens sans arrêt : il va, il revient. C’est le courant [[alternatif]].',
      ],
    },
    {
      id: 'hertz',
      type: 'title',
      text: 'Le nombre d’allers-retours par seconde se mesure en [[hertz]]. Celui des prises, en Europe : {50 Hz}, cinquante fois par seconde.',
    },
    {
      id: 'why-alternating',
      type: 'title',
      text: 'Pourquoi de l’alternatif dans les prises ? Sa [[tension]] se change facilement, ce qui permet de le transporter loin sans trop de pertes.',
      note: {
        label: 'Le transformateur',
        text: 'Deux bobines de fil enroulées autour d’un même noyau de fer. Il ne marche qu’en alternatif. C’est lui qui abaisse la tension des lignes électriques avant qu’elle arrive dans les maisons.',
      },
    },
    {
      id: 'chargers',
      type: 'title',
      text: 'L’électronique, elle, veut du continu. Un chargeur change le {230 V} alternatif de la prise en {5 V} continu pour le téléphone.',
    },
    {
      id: 'labels',
      type: 'title',
      text: 'Sur les chargeurs, une petite vague signale l’alternatif ; un trait plein au-dessus de pointillés signale le continu. Ils disent ce que l’appareil accepte et ce qu’il fournit.',
      home: 'Voir les notions',
    },
  ],
}
