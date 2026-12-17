import { error } from '@sveltejs/kit'
import { findNotion, NOTIONS } from '#lib/content/notions.ts'
import type { EntryGenerator, PageLoad } from './$types'

// Static build: one page per notion.
export const entries: EntryGenerator = () => NOTIONS.map(({ slug }) => ({ slug }))

export const load: PageLoad = ({ params }) => {
  const notion = findNotion(params.slug)
  if (!notion) error(404, 'Notion introuvable')
  return { notion, next: NOTIONS.at(NOTIONS.indexOf(notion) + 1) }
}
