import { expect, test } from 'vitest'
import { readingMinutes, screenCount, textsOf } from './readingTime.ts'
import type { Scene } from './schema.ts'

const words = (count: number) => Array.from({ length: count }, () => 'mot').join(' ')
const title = (text: string): Scene => ({ id: 'title', type: 'title', text })
const CHOICES = [{ text: 'oui', correct: true }, { text: 'non' }]
const QUANTITY = { label: 'Tension', unit: 'V', value: 1 } as const

test('counts one screen per scene, and one per step of a diagram', () => {
  const diagram: Scene = {
    id: 'diagram',
    type: 'diagram',
    diagram: 'circuit',
    label: 'Circuit',
    steps: ['a', 'b', 'c'],
  }
  expect(screenCount({ scenes: [title('a'), diagram] })).toBe(4)
})

test('takes longer the more there is to read', () => {
  expect(readingMinutes({ scenes: [title(words(200))] })).toBe(1)
  expect(readingMinutes({ scenes: [title(words(600))] })).toBe(3)
})

test('never announces less than a minute', () => {
  expect(readingMinutes({ scenes: [title('mot')] })).toBe(1)
})

test('does not count punctuation standing alone as words', () => {
  expect(readingMinutes({ scenes: [title(': '.repeat(1000))] })).toBe(1)
})

test('adds time to answer questions and try calculators, inside slides too', () => {
  const slide: Scene = {
    id: 'slide',
    type: 'slide',
    pieces: [
      { kind: 'quiz', choices: CHOICES, explanation: 'mot' },
      { kind: 'calculator', quantities: [QUANTITY, QUANTITY, QUANTITY] },
    ],
  }
  expect(readingMinutes({ scenes: [title(words(200))] })).toBe(1)
  expect(readingMinutes({ scenes: [title(words(200)), slide] })).toBe(2)
})

test('reads the texts of a slide, those of its cards included', () => {
  const pieces = [{ kind: 'heading', text: 'a' } as const, { kind: 'note', label: 'Note', text: 'b' } as const]
  expect(textsOf({ id: 'slide', type: 'slide', pieces: [{ kind: 'card', pieces }] })).toEqual(['a', 'b'])
})

test('reads the question, explanation, choices and note of a quiz', () => {
  const quiz: Scene = { id: 'quiz', type: 'quiz', question: 'q', explanation: 'e', choices: CHOICES }
  expect(textsOf(quiz)).toEqual(['q', 'e', 'oui', 'non', ''])
  expect(textsOf({ ...quiz, note: { label: 'Note', text: 'n' } })).toEqual(['q', 'e', 'oui', 'non', 'n'])
})

test('reads the title and summary of a title page', () => {
  expect(textsOf({ id: 'opening', type: 'opening', number: 1, title: 't', summary: 's' })).toEqual(['t', 's'])
})

test('reads the lines, text and note of a poster', () => {
  const poster: Scene = { id: 'poster', type: 'poster', lines: [{ text: 'a' }, { text: 'b', strip: true }] }
  expect(textsOf(poster)).toEqual(['a', 'b', '', ''])
  expect(textsOf({ ...poster, text: 't', note: { label: 'Note', text: 'n' } })).toEqual(['a', 'b', 't', 'n'])
})
