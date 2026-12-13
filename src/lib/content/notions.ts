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
        text: 'Volt, ampère, watt, hertz. Quatre mots sur chaque étiquette, rarement expliqués.',
      },
      {
        id: 'two-operations',
        type: 'title',
        text: 'Deux opérations suffisent pour tout comprendre ici : multiplier et diviser.',
        note: {
          label: 'Et les formules ?',
          text: 'Elles résument ce qui a été compris, après coup. Elles restent dans des notes comme celle-ci.',
        },
      },
      {
        id: 'start-anywhere',
        type: 'title',
        text: 'Les notions sont indépendantes. Commencez par celle qui vous intrigue.',
      },
    ],
  },
]

export function findNotion(slug: string): Notion | undefined {
  return NOTIONS.find((notion) => notion.slug === slug)
}
