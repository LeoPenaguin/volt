// The central glossary, written in glossary.json: scene texts link to it with [[id]]. `explained` names the scene that
// explains the term.
import { parseRichText } from '#lib/richText.ts'
import GLOSSARY from './glossary.json'
import { NOTIONS } from './notions.ts'
import { textsOf } from './readingTime.ts'
import type { Notion, Term } from './schema.ts'

export type { Term }

export const TERMS: Record<string, Term> = GLOSSARY.terms

// The lexicon order: alphabetical in French, accents ignored (« Ampère » before « Énergie » before « Fusible »).
export function sortedTerms(): [string, Term][] {
  return Object.entries(TERMS).sort(([, first], [, second]) => first.label.localeCompare(second.label, 'fr'))
}

// The courses a term appears in, each with the scene to open: the one that explains it first, then every other that
// cites it, at its first mention, in the order of the courses.
export function coursesOf(id: string): { notion: Notion; scene: string }[] {
  const { explained } = TERMS[id]
  const courses = NOTIONS.flatMap((notion) => {
    const scene =
      notion.slug === explained?.notion
        ? explained.scene
        : notion.scenes.find((item) => textsOf(item).some((text) => cites(text, id)))?.id
    return scene === undefined ? [] : [{ notion, scene }]
  })
  const isExplaining = ({ notion }: { notion: Notion }) => Number(notion.slug === explained?.notion)
  return courses.sort((first, second) => isExplaining(second) - isExplaining(first))
}

const cites = (text: string, id: string) =>
  parseRichText(text).some((segment) => 'term' in segment && segment.term === id)
