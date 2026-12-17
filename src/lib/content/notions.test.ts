// Content integrity: a typo in a scene text fails here instead of showing a broken word or link.
import { expect, test } from 'vitest'
import { isKnownUnit, parseRichText, type Segment } from '#lib/richText.ts'
import type { Scene } from '#lib/blocks/types.ts'
import { sortedTerms, TERMS } from './glossary'
import { findNotion, NOTIONS } from './notions'

function textsOf(scene: Scene): string[] {
  if (scene.type === 'diagram') return scene.steps
  return [scene.text, scene.note?.text ?? '']
}

const SEGMENTS: Segment[] = NOTIONS.flatMap((notion) => notion.scenes.flatMap(textsOf).flatMap(parseRichText))

function sceneExists(notion: string, scene: string): boolean {
  return findNotion(notion)?.scenes.some(({ id }) => id === scene) ?? false
}

test('finds a scene from its notion and id', () => {
  expect(sceneExists('tension', 'water-loop')).toBe(true)
  expect(sceneExists('tension', 'nowhere')).toBe(false)
  expect(sceneExists('nothing', 'water-loop')).toBe(false)
})

test('cites only terms of the glossary', () => {
  const terms = SEGMENTS.flatMap((segment) => (segment.type === 'term' ? [segment.term] : []))
  expect(terms.filter((term) => !(term in TERMS))).toEqual([])
})

test('writes values in known units', () => {
  const units = SEGMENTS.flatMap((segment) => (segment.type === 'value' ? [segment.unit] : []))
  expect(units.filter((unit) => !isKnownUnit(unit))).toEqual([])
})

test('links only to existing scenes', () => {
  const links = SEGMENTS.flatMap((segment) => (segment.type === 'link' ? [`${segment.notion}#${segment.scene}`] : []))
  expect(links.filter((link) => !sceneExists(...(link.split('#') as [string, string])))).toEqual([])
})

test('sends each glossary term back to an existing scene', () => {
  const explained = Object.values(TERMS).flatMap(({ explained: scene }) => (scene ? [scene] : []))
  expect(explained.filter(({ notion, scene }) => !sceneExists(notion, scene))).toEqual([])
})

test('calculates with three quantities in known units, consistent with each other', () => {
  const calculators = NOTIONS.flatMap(({ scenes }) =>
    scenes.flatMap((scene) => (scene.type === 'calculator' ? [scene] : [])),
  )
  for (const { quantities } of calculators) {
    expect(quantities.filter(({ unit }) => !isKnownUnit(unit))).toEqual([])
    const [first, second, product] = quantities.map(({ value }) => value)
    expect(quantities).toHaveLength(3)
    expect(first * second).toBe(product)
  }
})

test('gives every scene its own id, across notions: they all share one page', () => {
  const ids = NOTIONS.flatMap(({ scenes }) => scenes.map(({ id }) => id))
  expect(new Set(ids).size).toBe(ids.length)
})

test('sorts the lexicon in French alphabetical order, accents ignored', () => {
  const labels = sortedTerms().map(([, { label }]) => label)
  expect(labels).toEqual([...labels].sort((first, second) => first.localeCompare(second, 'fr')))
})
