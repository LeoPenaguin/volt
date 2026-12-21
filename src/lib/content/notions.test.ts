// Content integrity: a typo in a scene text fails here instead of showing a broken word or link.
import { expect, test } from 'vitest'
import { z } from 'zod'
import { STEP_FEELS } from '#lib/blocks/diagrams/index.ts'
import { isKnownUnit, parseRichText, type Segment } from '#lib/richText.ts'
import { sortedTerms, TERMS } from './glossary.ts'
import GLOSSARY from './glossary.json'
import GLOSSARY_JSON_SCHEMA from './glossary.schema.json'
import NOTION_JSON_SCHEMA from './notion.schema.json'
import { IMAGES } from './images.ts'
import { findNotion, NOTIONS } from './notions.ts'
import ORDER from './notions.json'
import { piecesOf, textsOf } from './readingTime.ts'
import COURSE from './course.json'
import COURSE_JSON_SCHEMA from './course.schema.json'
import { contrast, themeOf } from '#lib/theme.ts'
import { courseSchema, glossarySchema, notionSchema } from './schema.ts'

const FILES = import.meta.glob('./notions/*.json', { eager: true, import: 'default' })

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
  expect(sceneExists('tension', 'push-is-voltage')).toBe(true)
  expect(sceneExists('tension', 'nowhere')).toBe(false)
  expect(sceneExists('nothing', 'push-is-voltage')).toBe(false)
})

test('cites only terms of the glossary', () => {
  const terms = SEGMENTS.flatMap((segment) => (segment.type === 'term' ? [segment.term] : []))
  expect(terms.filter((term) => !(term in TERMS))).toEqual([])
})

test('writes values in known units', () => {
  const units = SEGMENTS.flatMap((segment) => (segment.type === 'value' ? [segment.unit] : []))
  expect(units.filter((unit) => !isKnownUnit(unit))).toEqual([])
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

test('gives every question exactly one right answer', () => {
  const unanswered = NOTIONS.flatMap(({ scenes }) =>
    scenes.flatMap((scene) =>
      [scene, ...piecesOf(scene)].some(
        (part) => 'choices' in part && part.choices.filter(({ correct }) => correct).length !== 1,
      )
        ? [scene.id]
        : [],
    ),
  )
  expect(unanswered).toEqual([])
})

test('opens every notion with its title page, numbered unless it stands apart', () => {
  const [about, ...numbered] = NOTIONS
  expect(about.scenes[0]).toMatchObject({ type: 'opening', number: undefined, title: about.title })
  expect(numbered.map(({ scenes }) => scenes[0])).toEqual(
    numbered.map(({ slug, title, summary }, index) => ({
      id: `${slug}-opening`,
      type: 'opening',
      number: index + 1,
      title,
      summary,
    })),
  )
})

test('starts and ends every notion with a sentence', () => {
  const sentences = new Set(['title', 'poster', 'slide'])
  const openings = NOTIONS.filter(({ scenes }) => !sentences.has(scenes[1].type)).map(({ slug }) => slug)
  const endings = NOTIONS.filter(({ scenes }) => !sentences.has(String(scenes.at(-1)?.type))).map(({ slug }) => slug)
  expect(openings).toEqual([])
  expect(endings).toEqual([])
})

test('folds formulas only, each one a calculation', () => {
  const formulas = NOTIONS.flatMap(({ scenes }) =>
    scenes.flatMap((scene) => [
      ...('formula' in scene && scene.formula ? [scene.formula] : []),
      ...piecesOf(scene).flatMap((piece) => (piece.kind === 'formula' ? [piece.text] : [])),
    ]),
  )
  expect(formulas.length).toBeGreaterThan(0)
  expect(formulas.filter((formula) => !formula.includes('='))).toEqual([])
})

test('pictures cards with an existing step of a diagram', () => {
  const wrong = NOTIONS.filter(({ cover }) => cover && cover.step > STEP_FEELS[cover.diagram].length)
  expect(wrong.map(({ slug }) => slug)).toEqual([])
})

test('shows only existing photos', () => {
  const names = NOTIONS.flatMap(({ scenes }) =>
    scenes.flatMap((scene) => (scene.type === 'poster' && scene.image ? [scene.image.name] : [])),
  )
  expect(names.filter((name) => !(name in IMAGES))).toEqual([])
})

test('gives every scene its own id, across notions: they all share one page', () => {
  const ids = NOTIONS.flatMap(({ scenes }) => scenes.map(({ id }) => id))
  expect(new Set(ids).size).toBe(ids.length)
})

test('sorts the lexicon in French alphabetical order, accents ignored', () => {
  const labels = sortedTerms().map(([, { label }]) => label)
  expect(labels).toEqual([...labels].sort((first, second) => first.localeCompare(second, 'fr')))
})

test('keeps the three colours of every notion readable: text on its ground, dark writing on the pale tint', () => {
  const weak = NOTIONS.filter((notion) => {
    const [ground, ui, light, dark] = themeOf(notion)!.match(/#\w+/g)!
    return contrast(ground, ui) < 4.5 || contrast(light, dark) < 7
  })
  expect(weak.map(({ slug }) => slug)).toEqual([])
})
