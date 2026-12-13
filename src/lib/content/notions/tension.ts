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
      id: 'everyday-voltages',
      type: 'title',
      text: 'Une pile pousse avec {1,5 V}. Une prise de courant, avec {230 V}.',
    },
  ],
}
