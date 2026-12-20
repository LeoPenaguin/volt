import type { Notion } from './schema.ts'
import ORDER from './notions.json'

export type { Notion }

// One JSON file per notion in notions/, named after its slug; notions.json gives the order of the home grid. The files
// are checked against the schema by notions.test.ts rather than here, which keeps Zod out of the app.
const FILES = import.meta.glob<Notion>('./notions/*.json', { eager: true, import: 'default' })

const NUMBERED = ORDER.filter((slug) => !FILES[`./notions/${slug}.json`].apart)

// Each one opens on its title page, numbered by its place in that order; those that stand apart do not count.
export const NOTIONS: Notion[] = ORDER.map((slug) => {
  const notion = FILES[`./notions/${slug}.json`]
  const { title, summary } = notion
  const number = notion.apart ? undefined : NUMBERED.indexOf(slug) + 1
  return {
    ...notion,
    number,
    scenes: [{ id: `${slug}-opening`, type: 'opening', number, title, summary }, ...notion.scenes],
  }
})

export function findNotion(slug: string): Notion | undefined {
  return NOTIONS.find((notion) => notion.slug === slug)
}
