import type { Notion } from './schema.ts'
import ORDER from './notions.json'

export type { Notion }

// One JSON file per notion in notions/, named after its slug; notions.json gives the order of the home grid. The files
// are checked against the schema by notions.test.ts rather than here, which keeps Zod out of the app.
const FILES = import.meta.glob<Notion>('./notions/*.json', { eager: true, import: 'default' })

export const NOTIONS: Notion[] = ORDER.map((slug) => FILES[`./notions/${slug}.json`])

export function findNotion(slug: string): Notion | undefined {
  return NOTIONS.find((notion) => notion.slug === slug)
}
