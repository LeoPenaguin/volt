import type { Notion } from '../notions.ts'

export const tension: Notion = {
  slug: 'tension',
  title: 'La tension (volt)',
  summary: "Ce qui pousse le courant, vu à travers un circuit d'eau.",
  scenes: [
    {
      id: 'water-loop',
      type: 'diagram',
      diagram: 'water-pipe',
      captions: 'slide',
      label: 'Un tuyau en boucle fermée, avec une pompe sur le côté gauche.',
      steps: [
        "Un circuit, c'est d'abord une boucle fermée. Ici, un tuyau.",
        "Le tuyau est plein d'eau, mais rien ne bouge.",
        "Une pompe pousse l'eau : elle se met à circuler.",
      ],
    },
    {
      id: 'push-is-voltage',
      type: 'title',
      text: "Cette poussée s'appelle la [[tension]]. Elle se mesure en [[volt|volts]].",
    },
    {
      id: 'higher-pushes-harder',
      type: 'diagram',
      diagram: 'water-tower',
      label: 'Un réservoir relié à un robinet par un tuyau. Posé bas, puis perché en hauteur.',
      steps: [
        'Un réservoir posé bas : l’eau sort du robinet sans force.',
        'Le même réservoir, perché plus haut : l’eau jaillit plus loin. Plus de hauteur, plus de poussée. Plus de [[tension]].',
      ],
    },
    {
      id: 'everyday-voltages',
      type: 'title',
      text: 'Une pile pousse avec {1,5 V}. Une prise de courant, avec {230 V}.',
    },
    {
      id: 'push-without-flow',
      type: 'title',
      text: 'Une tension peut exister sans que rien ne circule. Une pile posée sur une table pousse, mais tant que [la boucle](circuit#closing-the-loop) reste ouverte, rien ne bouge.',
    },
    {
      id: 'danger',
      type: 'title',
      text: 'Plus la tension est forte, plus elle pousse fort, y compris à travers le corps. Au-delà de {50 V} environ, elle devient dangereuse.',
      note: {
        label: 'Et une prise ?',
        text: 'Elle fournit {230 V}, bien au-delà du seuil. On ne touche jamais ses contacts, ni un fil dénudé qui y est branché.',
      },
      home: 'Voir les notions',
    },
  ],
}
