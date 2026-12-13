// The calculator's arithmetic: product = first × second, solved for whichever of the three is unknown.
import { spokenValue } from './richText.ts'

export type Quantity = { label: string; unit: string; value: number }

// Index of the unknown quantity: 0 and 1 are the factors, 2 the product.
export type Unknown = 0 | 1 | 2

const NUMBER = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 })

export function formatAmount(amount: number): string {
  return NUMBER.format(amount)
}

// Accepts the French comma and spaces between thousands: « 2 300,5 ».
export function parseAmount(text: string): number | undefined {
  const cleaned = text.replace(/\s/g, '').replace(',', '.')
  const amount = Number(cleaned)
  return cleaned === '' || !Number.isFinite(amount) ? undefined : amount
}

export function solve(values: (number | undefined)[], unknown: Unknown): number | undefined {
  const [first = NaN, second = NaN, product = NaN] = values
  const results = [product / second, product / first, first * second]
  const result = results[unknown]
  return Number.isFinite(result) ? result : undefined
}

// Which quantity is the result, then the two it comes from, for each unknown.
const LAYOUT: Record<Unknown, [number, number, number, '×' | '÷']> = {
  0: [0, 2, 1, '÷'],
  1: [1, 2, 0, '÷'],
  2: [2, 0, 1, '×'],
}

// The operation written out, shown and spoken: « 10 A = 2 300 W ÷ 230 V ».
export function equation(
  quantities: Quantity[],
  values: number[],
  unknown: Unknown,
): { shown: string; spoken: string } {
  const [result, left, right, operator] = LAYOUT[unknown]
  const shown = (i: number) => `${formatAmount(values[i])} ${quantities[i].unit}`
  const spoken = (i: number) => spokenValue(formatAmount(values[i]), quantities[i].unit)
  const word = operator === '×' ? 'fois' : 'divisé par'
  return {
    shown: `${shown(result)} = ${shown(left)} ${operator} ${shown(right)}`,
    spoken: `${spoken(result)} égale ${spoken(left)} ${word} ${spoken(right)}`,
  }
}
