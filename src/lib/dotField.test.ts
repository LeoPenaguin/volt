import { expect, test } from 'vitest'
import {
  advance,
  approach,
  axisOf,
  BANDS,
  bandOf,
  BURST_LIFE_S,
  colorOf,
  displace,
  dotSize,
  gridOf,
  MAX_DOT_SIZE,
  MAX_INTENSITY,
  liveShots,
  lookOf,
  mix,
  parseColor,
  SIZE_RANGE,
  spread,
  type Backdrop,
  type Color,
  type Frame,
  type Phases,
  type Shot,
} from './dotField.ts'
import { SUBJECT_COLORS, type Subject } from './content/course.ts'

const PAPER = parseColor('#121110')
const WIDTH = 400
const HEIGHT = 800

// The waves where they stand after `time` seconds at the backdrop's intensities.
function frameOf(backdrop: Backdrop | undefined, time = 0, shots: Shot[] = []): Frame {
  const look = lookOf(backdrop, PAPER, SUBJECT_COLORS)
  const phases: Phases = advance({ flow: 0, swing: 0 }, look, time)
  return { look, time, phases, shots, width: WIDTH, height: HEIGHT }
}

const dotAt = (x: number, y: number, seed = 0.5) => ({ x, y, seed })

test('reads and writes colours', () => {
  expect(parseColor('#ff5a1f')).toEqual([255, 90, 31])
  expect(colorOf([255, 89.6, 31.2])).toBe('rgb(255 90 31)')
  expect(mix([0, 0, 0], [100, 200, 50], 0.5)).toEqual([50, 100, 25])
})

test('spreads a few colours evenly over the bands, from the first to the last', () => {
  const bands = spread([
    [0, 0, 0],
    [150, 150, 150],
  ])
  expect(bands).toHaveLength(BANDS)
  expect(bands[0]).toEqual([0, 0, 0])
  expect(bands[BANDS - 1]).toEqual([150, 150, 150])
  expect(bands[5][0]).toBeCloseTo(50)
  expect(new Set(spread([[1, 2, 3]]).map(String)).size).toBe(1)
})

test('shows the subject colour muted with the dark paper, on a background darker still', () => {
  const look = lookOf({ subjects: ['current'] }, PAPER, SUBJECT_COLORS)
  const subject = parseColor('#2340ff')
  const [red, green, blue] = look.dots[0]
  expect(blue).toBeLessThan(subject[2])
  expect(blue).toBeGreaterThan(green)
  expect(look.background[0][2]).toBeLessThan(blue / 2)
  expect(look.background[0][0]).toBeLessThan(red)
  expect(look).toMatchObject({ size: 1, presence: 1, angle: Math.PI / 2 })
})

test('keeps every backdrop a dark variation of its subjects', () => {
  const lightness = ([red, green, blue]: Color) => (0.2126 * red + 0.7152 * green + 0.0722 * blue) / 255
  for (const subject of Object.keys(SUBJECT_COLORS) as Subject[]) {
    const look = lookOf({ subjects: [subject] }, PAPER, SUBJECT_COLORS)
    expect(lightness(look.background[0])).toBeLessThan(0.15)
    expect(lightness(look.dots[0])).toBeLessThan(0.3)
  }
})

test('spreads several subjects across the screen, one colour after the other', () => {
  const look = lookOf({ subjects: ['voltage', 'current'] }, PAPER, SUBJECT_COLORS)
  const [firstRed, , firstBlue] = look.dots[0]
  const [lastRed, , lastBlue] = look.dots[BANDS - 1]
  expect(firstRed).toBeGreaterThan(firstBlue)
  expect(lastBlue).toBeGreaterThan(lastRed)
})

test('fades into the paper of the page without a backdrop', () => {
  const look = lookOf(undefined, PAPER, SUBJECT_COLORS)
  expect(look.background[0]).toEqual(PAPER)
  expect(look.presence).toBe(0)
  expect(dotSize(frameOf(undefined), dotAt(200, 400))).toBe(0)
})

test('turns on only the effects a backdrop names, at their intensity, its own angle and dot size', () => {
  const look = lookOf(
    { subjects: ['energy'], effects: { flow: 2, bulge: 0.5 }, angle: 0, size: 1.1 },
    PAPER,
    SUBJECT_COLORS,
  )
  expect(look.amounts).toEqual({ breathe: 0, flow: 2, swing: 0, slope: 0, bulge: 0.5 })
  expect(look.angle).toBe(0)
  expect(look.size).toBe(1.1)
})

test('keeps the dot size of a backdrop within a calm range', () => {
  expect(lookOf({ subjects: ['energy'], size: 5 }, PAPER, SUBJECT_COLORS).size).toBe(SIZE_RANGE[1])
  expect(lookOf({ subjects: ['energy'], size: 0.1 }, PAPER, SUBJECT_COLORS).size).toBe(SIZE_RANGE[0])
})

test('never lets a dot grow past its limit, however strong the effects', () => {
  const frame = frameOf({ subjects: ['voltage'], effects: { slope: 10, breathe: 10 } }, 2, [
    { burst: 'surge', x: 0, y: 0, start: 2 },
  ])
  const sizes = gridOf(WIDTH, HEIGHT).dots.map((dot) => dotSize(frame, dot))
  expect(Math.max(...sizes)).toBe(MAX_DOT_SIZE)
})

test('glides from one look to the next', () => {
  const from = lookOf(undefined, PAPER, SUBJECT_COLORS)
  const to = lookOf({ subjects: ['danger'], effects: { breathe: 1 }, size: 1.2 }, PAPER, SUBJECT_COLORS)
  expect(approach(from, to, 0)).toEqual(from)
  const arrived = approach(from, to, 1)
  expect(arrived.dots[0].map(Math.round)).toEqual(to.dots[0].map(Math.round))
  expect(arrived).toMatchObject({ presence: 1, size: 1.2, amounts: to.amounts })
  const halfway = approach(from, to, 0.5)
  expect(halfway.presence).toBe(0.5)
  expect(halfway.size).toBeCloseTo(1.1)
  expect(halfway.amounts.breathe).toBe(0.5)
})

test('covers the whole screen with a centred grid of dots', () => {
  const { dots, step } = gridOf(WIDTH, HEIGHT)
  expect(step).toBe(20)
  const xs = dots.map(({ x }) => x)
  const ys = dots.map(({ y }) => y)
  expect(Math.min(...xs)).toBeLessThanOrEqual(0)
  expect(Math.max(...xs)).toBeGreaterThanOrEqual(WIDTH)
  expect(Math.min(...ys) + Math.max(...ys)).toBeCloseTo(HEIGHT)
  expect(dots.every(({ seed }) => seed >= 0 && seed < 1)).toBe(true)
  expect(gridOf(WIDTH, HEIGHT)).toEqual({ dots, step })
  expect(gridOf(100, 100).step).toBe(16)
})

test('runs the axis from edge to edge through the centre, along the angle', () => {
  expect(axisOf(frameOf({ subjects: ['neutral'] })).map(Math.round)).toEqual([200, 0, 200, 800])
  const [startX, startY, endX, endY] = axisOf(frameOf({ subjects: ['neutral'], angle: 0 }))
  expect([startX, endX]).toEqual([0, 400])
  expect(startY).toBeCloseTo(400)
  expect(endY).toBeCloseTo(400)
})

test('colours each dot with the band it stands in along the axis', () => {
  const frame = frameOf({ subjects: ['voltage', 'current'] })
  expect(bandOf(frame, dotAt(200, -10))).toBe(0)
  expect(bandOf(frame, dotAt(200, 399))).toBe(BANDS / 2 - 1)
  expect(bandOf(frame, dotAt(200, 810))).toBe(BANDS - 1)
})

test('gives every dot the same size when no effect runs', () => {
  const frame = frameOf({ subjects: ['neutral'] }, 3)
  expect(dotSize(frame, dotAt(0, 0))).toBeCloseTo(dotSize(frame, dotAt(300, 700)))
})

test('swells and shrinks every dot together as it breathes', () => {
  const backdrop: Backdrop = { subjects: ['neutral'], effects: { breathe: 1 } }
  const dot = dotAt(200, 400)
  expect(dotSize(frameOf(backdrop, 1.5), dot)).toBeGreaterThan(dotSize(frameOf(backdrop, 4.5), dot))
})

test('breathes deeper at a higher intensity', () => {
  const gentle = frameOf({ subjects: ['neutral'], effects: { breathe: 0.5 } }, 1.5)
  const deep = frameOf({ subjects: ['neutral'], effects: { breathe: 2 } }, 1.5)
  expect(dotSize(deep, dotAt(200, 400))).toBeGreaterThan(dotSize(gentle, dotAt(200, 400)))
})

test('moves a wave along the axis as time goes by', () => {
  const backdrop: Backdrop = { subjects: ['current'], effects: { flow: 1 } }
  const dot = dotAt(200, 300)
  expect(dotSize(frameOf(backdrop, 0), dot)).not.toBeCloseTo(dotSize(frameOf(backdrop, 0.5), dot))
})

test('runs the wave faster at a higher intensity, up to a limit, as high as at full intensity', () => {
  const flowing = (flow: number) => lookOf({ subjects: ['current'], effects: { flow } }, PAPER, SUBJECT_COLORS)
  const start: Phases = { flow: 0, swing: 0 }
  expect(advance(start, flowing(1), 1).flow).toBe(2 * advance(start, flowing(0.5), 1).flow)
  expect(advance(start, flowing(4), 1).flow).toBe(advance(start, flowing(MAX_INTENSITY), 1).flow)
  // Same wave height at 1 and above: it only goes faster.
  const heights = [1, 2].map((flow) => {
    const frame = frameOf({ subjects: ['current'], effects: { flow } })
    const sizes = gridOf(WIDTH, HEIGHT).dots.map((dot) => dotSize(frame, dot))
    return Math.max(...sizes) - Math.min(...sizes)
  })
  expect(heights[1]).toBeCloseTo(heights[0])
})

test('sends the wave back and forth when it swings', () => {
  const frame = frameOf({ subjects: ['frequency'], effects: { swing: 1 } })
  const at = (swing: number) => dotSize({ ...frame, phases: { flow: 0, swing } }, dotAt(200, 300))
  // Back where it was after a full swing.
  expect(at(0)).toBeCloseTo(at(2 * Math.PI))
  expect(at(0)).not.toBeCloseTo(at(Math.PI / 2))
  // Twice the intensity, twice as fast.
  const swinging = (swing: number) => lookOf({ subjects: ['frequency'], effects: { swing } }, PAPER, SUBJECT_COLORS)
  const start: Phases = { flow: 0, swing: 0 }
  expect(advance(start, swinging(1), 1).swing).toBe(2 * advance(start, swinging(0.5), 1).swing)
})

test('grows the dots on the side the slope pushes from, more so at a higher intensity', () => {
  const frame = frameOf({ subjects: ['voltage'], effects: { slope: 1 } })
  const steep = frameOf({ subjects: ['voltage'], effects: { slope: 2 } })
  const gap = (slope: Frame) => dotSize(slope, dotAt(200, 250)) - dotSize(slope, dotAt(200, 550))
  expect(dotSize(frame, dotAt(200, 20))).toBeGreaterThan(dotSize(frame, dotAt(200, 780)))
  expect(gap(steep)).toBeGreaterThan(gap(frame))
})

test('swells a ring of dots that spreads from where a ripple starts', () => {
  const backdrop: Backdrop = { subjects: ['neutral'] }
  const shot: Shot = { burst: 'ripple', x: 200, y: 400, start: 0 }
  const calm = dotSize(frameOf(backdrop), dotAt(200, 620))
  expect(dotSize(frameOf(backdrop, 0, [shot]), dotAt(200, 410))).toBeGreaterThan(calm)
  expect(dotSize(frameOf(backdrop, 1, [shot]), dotAt(200, 620))).toBeGreaterThan(calm)
  expect(dotSize(frameOf(backdrop, 1, [shot]), dotAt(200, 410))).toBeCloseTo(calm)
})

test('flares every dot up in a surge, then calms down', () => {
  const backdrop: Backdrop = { subjects: ['danger'] }
  const shot: Shot = { burst: 'surge', x: 0, y: 0, start: 0 }
  const dots = gridOf(WIDTH, HEIGHT).dots
  const total = (time: number) => dots.reduce((sum, dot) => sum + dotSize(frameOf(backdrop, time, [shot]), dot), 0)
  expect(total(0.05)).toBeGreaterThan(total(1.1))
  expect(total(1.1)).toBeGreaterThan(dots.length * dotSize(frameOf(backdrop), dots[0]) - 1)
})

test('keeps a burst only for its lifetime', () => {
  const shots: Shot[] = [
    { burst: 'ripple', x: 0, y: 0, start: 0 },
    { burst: 'surge', x: 0, y: 0, start: 1 },
  ]
  expect(liveShots(shots, BURST_LIFE_S.ripple - 0.1)).toHaveLength(2)
  expect(liveShots(shots, BURST_LIFE_S.ripple + 0.1)).toEqual([shots[1]])
})

test('pushes the dots away from the centre when the grid bulges, the corners staying put', () => {
  const flat = frameOf({ subjects: ['neutral'] })
  const bulging = frameOf({ subjects: ['neutral'], effects: { bulge: 1 } })
  expect(displace(flat, dotAt(250, 450))).toEqual([250, 450])
  const [x, y] = displace(bulging, dotAt(250, 450))
  expect(x).toBeGreaterThan(250)
  expect(y).toBeGreaterThan(450)
  expect(displace(bulging, dotAt(200, 400))).toEqual([200, 400])
  const [cornerX, cornerY] = displace(bulging, dotAt(400, 800))
  expect(cornerX).toBeCloseTo(400)
  expect(cornerY).toBeCloseTo(800)
})
