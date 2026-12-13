import type { Notion } from '../notions.ts'

export const introduction: Notion = {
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
}
