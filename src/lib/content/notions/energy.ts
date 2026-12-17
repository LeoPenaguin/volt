import type { Notion } from '../notions.ts'

export const energy: Notion = {
  slug: 'energie',
  title: 'L’énergie (wattheure)',
  summary: 'La puissance multipliée par le temps : ce que compte la facture.',
  scenes: [
    {
      id: 'total',
      type: 'title',
      text: 'La [[puissance]] dit à quel rythme un appareil utilise l’énergie. L’[[energie|énergie]], c’est le total, une fois le temps passé.',
    },
    {
      id: 'filling-up',
      type: 'diagram',
      diagram: 'bucket',
      label: 'Un robinet ouvert au-dessus d’un seau, qui se remplit peu à peu.',
      steps: [
        'Un robinet coule dans un seau. La force avec laquelle il coule, c’est la puissance.',
        'Au bout d’une heure, le seau s’est un peu rempli.',
        'Au bout de trois heures, trois fois plus. Ce qui s’est accumulé, c’est l’énergie.',
      ],
    },
    {
      id: 'watt-hour',
      type: 'title',
      text: 'L’énergie se compte en [[wattheure|wattheures]] : des watts pendant des heures. Une ampoule de {10 W} allumée {3 h} :\n10 × 3 = {30 Wh}',
      note: {
        label: 'La formule',
        text: 'Énergie = puissance × durée. En symboles : E = P × t.',
      },
    },
    {
      id: 'kilowatt-hour',
      type: 'title',
      text: 'Pour les gros chiffres, on compte par milliers : 1 000 wattheures font un [[kilowattheure]], noté kWh. C’est l’unité de la facture d’électricité.',
    },
    {
      id: 'try-appliance',
      type: 'calculator',
      text: 'Essayez avec un appareil : sa puissance est écrite sur son étiquette.',
      quantities: [
        { label: 'Puissance', unit: 'W', value: 2000 },
        { label: 'Durée', unit: 'h', value: 0.5 },
        { label: 'Énergie', unit: 'Wh', value: 1000 },
      ],
    },
    {
      id: 'small-but-long',
      type: 'title',
      text: 'Une box internet de {10 W}, allumée toute l’année : environ {88 kWh}. Presque autant qu’un sèche-cheveux de {2 kW}, dix minutes par jour.',
    },
    {
      id: 'batteries',
      type: 'title',
      text: 'Une batterie stocke de l’énergie, comptée en wattheures elle aussi. Celle d’un téléphone : environ {15 Wh}. Celle d’un vélo électrique : environ {500 Wh}.',
      home: 'Voir les notions',
    },
  ],
}
