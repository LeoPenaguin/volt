import { render } from 'vitest-browser-svelte'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { SUBJECT_COLORS } from '#lib/content/course.ts'
import { feel } from '#lib/haptics.ts'
import { gridOf, lookOf, parseColor, type Backdrop, type Color } from '#lib/dotField.ts'
import DotField from './DotField.svelte'

// The real feels, watched: on the web they do nothing.
vi.mock('#lib/haptics.ts', { spy: true })

const PAPER = parseColor('#121110')
const NEUTRAL: Backdrop = { subjects: ['neutral'] }
const CURRENT: Backdrop = { subjects: ['current'] }
const NEUTRAL_DOTS = lookOf(NEUTRAL, PAPER, SUBJECT_COLORS).dots[0]

beforeEach(() => {
  // Frames come when the test says so.
  vi.useFakeTimers({ toFake: ['requestAnimationFrame', 'cancelAnimationFrame', 'performance'] })
})

afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
})

async function renderField(backdrop: Backdrop | undefined, still = true) {
  const screen = await render(DotField, { props: { backdrop, still, subjectColors: SUBJECT_COLORS } })
  const canvas = screen.container.querySelector('canvas')!
  vi.advanceTimersToNextFrame()
  return { screen, canvas }
}

// Colour of the canvas at a point of the screen.
function pixelAt(canvas: HTMLCanvasElement, x: number, y: number): Color {
  const ratio = canvas.width / innerWidth
  const [red, green, blue] = canvas.getContext('2d')!.getImageData(x * ratio, y * ratio, 1, 1).data
  return [red, green, blue]
}

function expectColor(actual: Color, expected: Color) {
  actual.forEach((channel, i) => {
    expect(Math.abs(channel - expected[i])).toBeLessThanOrEqual(2)
  })
}

// Share of the screen the dots cover, sampled on a sparse grid of pixels.
function dotCover(canvas: HTMLCanvasElement, dots: Color): number {
  const { data } = canvas.getContext('2d')!.getImageData(0, 0, canvas.width, canvas.height)
  let covered = 0
  let sampled = 0
  for (let i = 0; i < data.length; i += 4 * 7) {
    sampled++
    if (Math.abs(data[i] - dots[0]) + Math.abs(data[i + 1] - dots[1]) + Math.abs(data[i + 2] - dots[2]) < 12) covered++
  }
  return covered / sampled
}

const grid = () => gridOf(innerWidth, innerHeight)
// A dot near the middle of the screen, and a point halfway between it and its neighbours.
function middleDot() {
  const { dots, step } = grid()
  const dot = dots.reduce((best, candidate) =>
    Math.hypot(candidate.x - innerWidth / 2, candidate.y - innerHeight / 2) <
    Math.hypot(best.x - innerWidth / 2, best.y - innerHeight / 2)
      ? candidate
      : best,
  )
  return { dot, between: { x: dot.x + step / 2, y: dot.y + step / 2 }, step }
}

test('paints the dots in the colour of the subject, on a background darkened with the paper', async () => {
  const { canvas } = await renderField(CURRENT)
  const look = lookOf(CURRENT, PAPER, SUBJECT_COLORS)
  const { dot, between } = middleDot()
  expectColor(pixelAt(canvas, dot.x, dot.y), look.dots[0])
  expectColor(pixelAt(canvas, between.x, between.y), look.background[0])
})

test('shows the plain paper of the page without a backdrop', async () => {
  const { canvas } = await renderField(undefined)
  const { dot } = middleDot()
  expectColor(pixelAt(canvas, dot.x, dot.y), PAPER)
})

test('glides into the next backdrop instead of jumping to it', async () => {
  const { screen, canvas } = await renderField(undefined, false)
  const { between } = middleDot()
  const target = lookOf(CURRENT, PAPER, SUBJECT_COLORS).background[0]
  await screen.rerender({ backdrop: CURRENT })
  vi.advanceTimersToNextFrame()
  vi.advanceTimersToNextFrame()
  const [, , blue] = pixelAt(canvas, between.x, between.y)
  expect(blue).toBeGreaterThan(PAPER[2])
  expect(blue).toBeLessThan(target[2] - 5)
  vi.advanceTimersByTime(10000)
  expectColor(pixelAt(canvas, between.x, between.y), target)
})

test('changes at once in reduced motion', async () => {
  const { screen, canvas } = await renderField(undefined)
  await screen.rerender({ backdrop: CURRENT })
  vi.advanceTimersToNextFrame()
  const { between } = middleDot()
  expectColor(pixelAt(canvas, between.x, between.y), lookOf(CURRENT, PAPER, SUBJECT_COLORS).background[0])
})

test('skips what was still gliding when reduced motion turns on', async () => {
  const { screen, canvas } = await renderField(undefined, false)
  await screen.rerender({ backdrop: CURRENT })
  vi.advanceTimersToNextFrame()
  await screen.rerender({ still: true })
  vi.advanceTimersToNextFrame()
  const { between } = middleDot()
  expectColor(pixelAt(canvas, between.x, between.y), lookOf(CURRENT, PAPER, SUBJECT_COLORS).background[0])
})

test('swells the dots a ripple passes over, then calms down', async () => {
  const { screen, canvas } = await renderField(NEUTRAL, false)
  vi.advanceTimersByTime(10000)
  const calm = dotCover(canvas, NEUTRAL_DOTS)
  const { dot } = middleDot()
  screen.component.trigger('ripple', dot.x, dot.y)
  vi.advanceTimersByTime(300)
  expect(dotCover(canvas, NEUTRAL_DOTS)).toBeGreaterThan(calm)
  vi.advanceTimersByTime(3000)
  expect(dotCover(canvas, NEUTRAL_DOTS)).toBeCloseTo(calm, 2)
})

test('plays the burst of a backdrop as its scene comes up', async () => {
  const { screen, canvas } = await renderField(NEUTRAL, false)
  vi.advanceTimersByTime(10000)
  const calm = dotCover(canvas, NEUTRAL_DOTS)
  await screen.rerender({ backdrop: { subjects: ['neutral'], burst: 'surge', restart: true } })
  vi.advanceTimersByTime(100)
  expect(dotCover(canvas, NEUTRAL_DOTS)).toBeGreaterThan(calm)
})

test('plays no burst in reduced motion', async () => {
  const { screen, canvas } = await renderField(NEUTRAL)
  const calm = dotCover(canvas, NEUTRAL_DOTS)
  screen.component.trigger('surge')
  vi.advanceTimersByTime(100)
  expect(dotCover(canvas, NEUTRAL_DOTS)).toBe(calm)
})

test('draws bigger dots for a bigger size', async () => {
  const { screen, canvas } = await renderField(NEUTRAL)
  const normal = dotCover(canvas, NEUTRAL_DOTS)
  await screen.rerender({ backdrop: { subjects: ['neutral'], size: 1.2 } })
  vi.advanceTimersToNextFrame()
  expect(dotCover(canvas, NEUTRAL_DOTS)).toBeGreaterThan(normal * 1.2)
})

test('stops drawing once nothing moves', async () => {
  await renderField(undefined, false)
  vi.advanceTimersByTime(100)
  expect(vi.getTimerCount()).toBe(0)
})

test('keeps drawing while a backdrop is on screen, and stops when it goes', async () => {
  const { screen } = await renderField(NEUTRAL, false)
  vi.advanceTimersByTime(100)
  expect(vi.getTimerCount()).toBe(1)
  await screen.unmount()
  expect(vi.getTimerCount()).toBe(0)
})

test('draws nothing when the canvas offers no 2D context', async () => {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
  const { canvas } = await renderField(CURRENT)
  expect(canvas.getAttribute('aria-hidden')).toBe('true')
})

test('feels a surge as danger and a ripple as a light touch, even in reduced motion', async () => {
  const { screen } = await renderField({ subjects: ['danger'], burst: 'surge' })
  expect(feel).toHaveBeenCalledWith('danger')
  screen.component.trigger('ripple')
  expect(feel).toHaveBeenLastCalledWith('touch')
})
