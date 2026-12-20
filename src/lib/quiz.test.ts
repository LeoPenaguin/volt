import { expect, test } from 'vitest'
import { grade, isMultiple } from './quiz.ts'

test('asks for one choice when one is right, for several when several are', () => {
  expect(isMultiple([false, true, false])).toBe(false)
  expect(isMultiple([true, true, false])).toBe(true)
})

test('passes the reader who picked every right choice and no other', () => {
  expect(grade([false, true, true], [false, true, true])).toEqual({
    passed: true,
    marks: [undefined, 'right', 'right'],
  })
})

test('marks a wrong pick, and the right choices left out', () => {
  expect(grade([true, false, true], [false, true, true])).toEqual({
    passed: false,
    marks: ['missed', 'wrong', 'right'],
  })
})
