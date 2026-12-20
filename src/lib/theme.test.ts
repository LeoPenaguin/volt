import { expect, test } from 'vitest'
import { contrast, themeOf } from './theme.ts'

test('measures contrast as WCAG does, whatever the order', () => {
  expect(contrast('#000000', '#ffffff')).toBeCloseTo(21)
  expect(contrast('#ffffff', '#000000')).toBeCloseTo(21)
})

const inkOf = (color: string) => /--ink: (#\w+)/.exec(themeOf({ color })!)![1]
const channels = (hex: string) => [1, 3, 5].map((start) => Number.parseInt(hex.slice(start, start + 2), 16))

test('writes on a bright colour in a dark shade of it, never in black', () => {
  const ink = inkOf('#ff5a1f')
  const [red, green, blue] = channels(ink)
  expect(red).toBeGreaterThan(green)
  expect(green).toBeGreaterThan(blue)
  expect(red).toBeGreaterThan(70)
  expect(contrast('#ff5a1f', ink)).toBeGreaterThanOrEqual(4.5)
})

test('writes on a deep colour in a light tint of it', () => {
  const ink = inkOf('#2340ff')
  const [red, , blue] = channels(ink)
  expect(blue).toBeGreaterThan(red)
  expect(contrast('#2340ff', ink)).toBeGreaterThanOrEqual(4.5)
})

test('falls back on black or white for a colour too middling for any shade of it', () => {
  expect(inkOf('#767676')).toBe('#000000')
})

test('leaves a notion without a colour in the dark theme', () => {
  expect(themeOf({})).toBeUndefined()
})

test('turns a notion around in the deep tone: a dark shade as the paper, a light tint to read, the colour to strike', () => {
  const style = themeOf({ color: '#ff5a1f', tone: 'deep' })!
  const value = (name: string) => new RegExp(`--${name}: (#\\w+)`).exec(style)![1]
  const [red, , blue] = channels(value('paper'))
  expect(red).toBeGreaterThan(blue)
  expect(value('headline')).toBe('#ff5a1f')
  expect(contrast(value('paper'), value('headline'))).toBeGreaterThanOrEqual(4.5)
  expect(contrast(value('paper'), value('ink'))).toBeGreaterThanOrEqual(10)
})

test('takes the second colour of the pair as given: the ink when bright, the paper when deep', () => {
  expect(themeOf({ color: '#b8f03c', accent: '#1f3000' })).toContain('--paper: #b8f03c; --ink: #1f3000')
  expect(themeOf({ color: '#b48cff', tone: 'deep', accent: '#1d0b36' })).toContain('--paper: #1d0b36')
})

test('lightens a colour too dark to strike on its deep paper', () => {
  expect(themeOf({ color: '#2340ff', tone: 'deep' })).not.toContain('--headline: #2340ff')
})
