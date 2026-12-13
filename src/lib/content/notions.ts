import type { Scene } from '#lib/blocks/types.ts'

export type Notion = { slug: string; title: string; summary: string; scenes: Scene[] }

export const NOTIONS: Notion[] = [
  {
    slug: 'introduction',
    title: 'Introduction',
    summary: 'Quatre mots sur chaque étiquette, deux opérations pour les comprendre.',
    scenes: [
      { id: 'everywhere', type: 'title', text: "L'électricité est partout. On la voit rarement." },
      {
        id: 'four-words',
        type: 'title',
        text: '[[volt|Volt]], [[ampere|ampère]], [[watt]], [[hertz]]. Quatre mots sur chaque étiquette, rarement expliqués.',
      },
      {
        id: 'two-operations',
        type: 'title',
        text: 'Deux opérations suffisent pour tout comprendre ici : ==multiplier et diviser==.',
        note: {
          label: 'Et les formules ?',
          text: 'Elles résument ce qui a été compris, après coup. Elles restent dans des notes comme celle-ci.',
        },
      },
      {
        id: 'everyday-math',
        type: 'title',
        text: '10\u00a0% de batterie par heure\u00a0×\u00a05\u00a0heures =\u00a050\u00a0%\n==On multiplie.==\n\n100\u00a0%\u00a0÷\u00a010\u00a0% par heure =\u00a010\u00a0heures\n==On divise.==',
      },
      {
        id: 'start-anywhere',
        type: 'title',
        text: 'Les notions sont indépendantes. Commencez par celle qui vous intrigue.',
        home: 'Voir les notions',
        note: {
          label: 'Par où commencer ?',
          text: "Par exemple par [la tension](tension#water-loop), avec un circuit d'eau.",
        },
      },
    ],
  },
  {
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
  },
]

export function findNotion(slug: string): Notion | undefined {
  return NOTIONS.find((notion) => notion.slug === slug)
}
