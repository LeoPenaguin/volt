import { expect, test } from 'vitest'
import { offsetPath, VOLT_SHAPE } from './voltShape.ts'

test('draws the signature shape at its full step', () => {
  expect(VOLT_SHAPE).toBe(
    'M24,28H40.77A9,9 0 0 0 49.69,20.2A21,21 0 0 1 70.5,2H76A21,21 0 0 1 97,23V51A21,21 0 0 1 76,72H59.23A9,9 0 0 0 50.31,79.8A21,21 0 0 1 29.5,98H24A21,21 0 0 1 3,77V49A21,21 0 0 1 24,28Z',
  )
})

test('starts from a rounded square, both halves level', () => {
  expect(offsetPath(0)).toBe(
    'M24,2H70.5A9,9 0 0 0 70.5,2A21,21 0 0 1 70.5,2H76A21,21 0 0 1 97,23V77A21,21 0 0 1 76,98H29.5A9,9 0 0 0 29.5,98A21,21 0 0 1 29.5,98H24A21,21 0 0 1 3,77V23A21,21 0 0 1 24,2Z',
  )
})
