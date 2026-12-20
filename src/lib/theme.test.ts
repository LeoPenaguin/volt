import { expect, test } from 'vitest'
import { contrast, themeOf } from './theme.ts'

test('measures contrast as WCAG does, whatever the order', () => {
  expect(contrast('#000000', '#ffffff')).toBeCloseTo(21)
  expect(contrast('#ffffff', '#000000')).toBeCloseTo(21)
})

const inkOf = (color: string) => /--ui: (#\w+)/.exec(themeOf({ color })!)![1]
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

const valueOf = (style: string, name: string) => new RegExp(`--${name}: (#\\w+)`).exec(style)![1]

test('turns a notion around in the deep tone: a very dark shade as the ground, the colour itself on it', () => {
  const style = themeOf({ color: '#ff5a1f', tone: 'deep' })!
  const [red, , blue] = channels(valueOf(style, 'ground'))
  expect(red).toBeGreaterThan(blue)
  expect(valueOf(style, 'ui')).toBe('#ff5a1f')
  expect(contrast(valueOf(style, 'ground'), valueOf(style, 'ui'))).toBeGreaterThanOrEqual(4.5)
})

test('takes the second colour of the pair as given: the interface when bright, the ground when deep', () => {
  expect(themeOf({ color: '#b8f03c', accent: '#1f3000' })).toContain('--ground: #b8f03c; --ui: #1f3000')
  expect(themeOf({ color: '#b48cff', tone: 'deep', accent: '#1d0b36' })).toContain('--ground: #1d0b36; --ui: #b48cff')
})

test('mixes the pale tint from the colour, unless given, and tells which of the pair is the darker', () => {
  expect(themeOf({ color: '#4cc3ff', accent: '#002a40' })).toContain('--light: #dbf3ff; --dark: #002a40')
  expect(themeOf({ color: '#ff5a1f', tone: 'deep', accent: '#2d0c00', light: '#ffd9c4' })).toContain(
    '--light: #ffd9c4; --dark: #2d0c00',
  )
})

test('lightens a colour too dark to read on its deep ground', () => {
  expect(themeOf({ color: '#2340ff', tone: 'deep' })).not.toContain('--ui: #2340ff')
})
