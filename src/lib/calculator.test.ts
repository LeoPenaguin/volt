import { describe, expect, test } from 'vitest'
import { equation, formatAmount, parseAmount, solve } from './calculator'

const POWER = [
  { label: 'Tension', unit: 'V', value: 230 },
  { label: 'Courant', unit: 'A', value: 10 },
  { label: 'Puissance', unit: 'W', value: 2300 },
]

describe('parseAmount', () => {
  test('reads French numbers, with a comma and spaces between thousands', () => {
    expect(parseAmount('1,5')).toBe(1.5)
    expect(parseAmount(formatAmount(2300))).toBe(2300)
  })

  test('rejects empty and non-numeric fields', () => {
    expect(parseAmount(' ')).toBeUndefined()
    expect(parseAmount('douze')).toBeUndefined()
  })
})

describe('solve', () => {
  test('multiplies the two factors to get the product', () => {
    expect(solve([230, 10, undefined], 2)).toBe(2300)
  })

  test('divides the product by the other factor to get a factor', () => {
    expect(solve([undefined, 10, 2300], 0)).toBe(230)
    expect(solve([230, undefined, 2300], 1)).toBe(10)
  })

  test('gives no result for a missing value or a division by zero', () => {
    expect(solve([undefined, undefined, 2300], 0)).toBeUndefined()
    expect(solve([undefined, 0, 2300], 0)).toBeUndefined()
  })
})

describe('equation', () => {
  test('writes a multiplication with the result first', () => {
    expect(equation(POWER, [230, 10, 2300], 2)).toEqual({
      shown: `${formatAmount(2300)} W = 230 V × 10 A`,
      spoken: `${formatAmount(2300)} watts égale 230 volts fois 10 ampères`,
    })
  })

  test('writes a division of the product by the known factor', () => {
    expect(equation(POWER, [230, 10, 2300], 1).spoken).toBe(
      `10 ampères égale ${formatAmount(2300)} watts divisé par 230 volts`,
    )
    expect(equation(POWER, [230, 10, 2300], 0).shown).toBe(`230 V = ${formatAmount(2300)} W ÷ 10 A`)
  })
})
