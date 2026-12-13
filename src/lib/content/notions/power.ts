import type { Notion } from '../notions.ts'

export const power: Notion = {
  slug: 'puissance',
  title: 'La puissance (watt)',
  summary: 'L’énergie utilisée à chaque seconde : la tension multipliée par le courant.',
  scenes: [
    {
      id: 'each-second',
      type: 'title',
      text: 'La [[puissance]], c’est l’énergie qu’un appareil utilise à chaque seconde. Elle se mesure en [[watt|watts]].',
    },
    {
      id: 'on-labels',
      type: 'title',
      text: 'Elle est écrite presque partout. Une ampoule LED : {8 W}. Un chargeur de téléphone : {20 W}. Un sèche-cheveux : {2 kW}, soit 2 000 watts.',
    },
    {
      id: 'push-and-flow',
      type: 'title',
      text: 'Ce chiffre vient de deux choses : [la poussée](tension#push-is-voltage) et [le débit](courant#counting). Une forte poussée et un gros débit donnent beaucoup de puissance.',
    },
    {
      id: 'multiply',
      type: 'title',
      text: 'La puissance, c’est la tension multipliée par le courant. Une bouilloire sur une prise :\n{230 V} × {10 A} = {2\u202f300 W}',
      note: {
        label: 'La formule',
        text: 'Puissance = tension × courant. En symboles : P = U × I.',
      },
    },
    {
      id: 'try',
      type: 'calculator',
      text: 'Essayez : choisissez la valeur à calculer, puis changez les deux autres.',
      quantities: [
        { label: 'Tension', unit: 'V', value: 230 },
        { label: 'Courant', unit: 'A', value: 10 },
        { label: 'Puissance', unit: 'W', value: 2300 },
      ],
    },
    {
      id: 'divide',
      type: 'title',
      text: 'Dans l’autre sens, on divise. Un chargeur de {20 W} sur une prise de {230 V} :\n20 ÷ 230 = moins d’un dixième d’ampère.',
    },
    {
      id: 'not-better',
      type: 'title',
      text: 'Plus de watts ne veut pas dire « meilleur », seulement « plus gourmand ». Une ampoule LED de {8 W} éclaire autant qu’une ancienne ampoule de {60 W}.',
      home: 'Voir les notions',
    },
  ],
}
