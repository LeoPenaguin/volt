// Content integrity: a typo in a scene text fails here instead of showing a broken word or link.
import { expect, test } from 'vitest'
import { z } from 'zod'
import { isKnownUnit, parseRichText, type Segment } from '#lib/richText.ts'
import { sortedTerms, TERMS } from './glossary.ts'
import GLOSSARY from './glossary.json'
import GLOSSARY_JSON_SCHEMA from './glossary.schema.json'
import NOTION_JSON_SCHEMA from './notion.schema.json'
import { findNotion, NOTIONS } from './notions.ts'
import ORDER from './notions.json'
import COURSE from './course.json'
import COURSE_JSON_SCHEMA from './course.schema.json'
import { courseSchema, glossarySchema, notionSchema, type Piece, type Scene } from './schema.ts'

const FILES = import.meta.glob('./notions/*.json', { eager: true, import: 'default' })

// Every piece of a slide, those of its cards included.
function piecesOf(scene: Scene): Piece[] {
  if (scene.type !== 'slide') return []
  return scene.pieces.flatMap((piece): Piece[] => (piece.kind === 'card' ? [piece, ...piece.pieces] : [piece]))
}

function textsOfPiece(piece: Piece): string[] {
  if (piece.kind === 'heading' || piece.kind === 'text' || piece.kind === 'note') return [piece.text]
  if (piece.kind === 'quiz') return [piece.explanation, ...piece.choices.map(({ text }) => text)]
  return []
}

function textsOf(scene: Scene): string[] {
  if (scene.type === 'slide') return piecesOf(scene).flatMap(textsOfPiece)
  if (scene.type === 'diagram') return scene.steps
  if (scene.type === 'quiz') {
    return [scene.question, scene.explanation, ...scene.choices.map(({ text }) => text), scene.note?.text ?? '']
  }
  return [scene.text, scene.note?.text ?? '']
}

const SEGMENTS: Segment[] = NOTIONS.flatMap((notion) => notion.scenes.flatMap(textsOf).flatMap(parseRichText))

function sceneExists(notion: string, scene: string): boolean {
  return findNotion(notion)?.scenes.some(({ id }) => id === scene) ?? false
}

test('writes every notion file in the shape of the schema', () => {
  const issues = Object.entries(FILES).flatMap(([path, file]) =>
    (notionSchema.safeParse(file).error?.issues ?? []).map(
      (issue) => `${path}: ${issue.path.join('.')} ${issue.message}`,
    ),
  )
  expect(issues).toEqual([])
})

test('names every notion file after its slug', () => {
  const misnamed = Object.entries(FILES).filter(
    ([path, file]) => path !== `./notions/${notionSchema.parse(file).slug}.json`,
  )
  expect(misnamed.map(([path]) => path)).toEqual([])
})

test('places every notion file once in the order of the home grid', () => {
  const listed = ORDER.map((slug) => `./notions/${slug}.json`)
  expect(listed.toSorted()).toEqual(Object.keys(FILES).toSorted())
})

test('writes the course in the shape of the schema', () => {
  expect(courseSchema.safeParse(COURSE).error?.issues ?? []).toEqual([])
})

test('writes the glossary in the shape of the schema', () => {
  expect(glossarySchema.safeParse(GLOSSARY).error?.issues ?? []).toEqual([])
})

test('keeps the JSON Schemas in step with schema.ts: pnpm content:schema rewrites them', () => {
  expect(z.toJSONSchema(notionSchema)).toEqual(NOTION_JSON_SCHEMA)
  expect(z.toJSONSchema(glossarySchema)).toEqual(GLOSSARY_JSON_SCHEMA)
  expect(z.toJSONSchema(courseSchema)).toEqual(COURSE_JSON_SCHEMA)
})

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
    scenes.flatMap((scene) => [scene, ...piecesOf(scene)]).flatMap((part) => ('quantities' in part ? [part] : [])),
  )
  for (const { quantities } of calculators) {
    expect(quantities.filter(({ unit }) => !isKnownUnit(unit))).toEqual([])
    const [first, second, product] = quantities.map(({ value }) => value)
    expect(quantities).toHaveLength(3)
    expect(first * second).toBe(product)
  }
})

test('gives every question at least one right answer', () => {
  const unanswered = NOTIONS.flatMap(({ scenes }) =>
    scenes.flatMap((scene) =>
      [scene, ...piecesOf(scene)].some((part) => 'choices' in part && !part.choices.some(({ correct }) => correct))
        ? [scene.id]
        : [],
    ),
  )
  expect(unanswered).toEqual([])
})

test('opens every notion with a sentence and ends it with a sentence that leads back to the notions', () => {
  const sentences = new Set(['title', 'slide'])
  const openings = NOTIONS.filter(({ scenes }) => !sentences.has(scenes[0].type)).map(({ slug }) => slug)
  const endings = NOTIONS.filter(({ scenes }) => {
    const last = scenes.at(-1)
    return last === undefined || !('home' in last) || last.home === undefined
  }).map(({ slug }) => slug)
  expect(openings).toEqual([])
  expect(endings).toEqual([])
})

test('gives every scene its own id, across notions: they all share one page', () => {
  const ids = NOTIONS.flatMap(({ scenes }) => scenes.map(({ id }) => id))
  expect(new Set(ids).size).toBe(ids.length)
})

test('sorts the lexicon in French alphabetical order, accents ignored', () => {
  const labels = sortedTerms().map(([, { label }]) => label)
  expect(labels).toEqual([...labels].sort((first, second) => first.localeCompare(second, 'fr')))
})
