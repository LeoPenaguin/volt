// The central glossary, written in glossary.json: scene texts link to it with [[id]]. `explained` names the scene that
// explains the term.
import GLOSSARY from './glossary.json'
import type { Term } from './schema.ts'

export type { Term }

export const TERMS: Record<string, Term> = GLOSSARY.terms

// The lexicon order: alphabetical in French, accents ignored (« Ampère » before « Énergie » before « Fusible »).
export function sortedTerms(): [string, Term][] {
  return Object.entries(TERMS).sort(([, first], [, second]) => first.label.localeCompare(second.label, 'fr'))
}
