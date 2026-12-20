// The backdrop of the presentations: a full-screen grid of dots, in the colours of the scene's subjects, that
// breathes, flows or bulges behind it. Pure: what the grid looks like at a given time; DotField.svelte draws it.
import type { Backdrop } from '#lib/content/schema.ts'

// One effect, one meaning (docs/03-direction-artistique.md). flow: current goes through, a wave runs along the angle.
// swing: the current changes direction, the wave goes back and forth. slope: a voltage, dots big where it pushes from
// (the start of the axis), small where it pushes to. bulge: something builds up, the grid swells like a cushion.
// breathe: nothing in particular, every dot swells and shrinks together, slowly.
export const EFFECTS = ['breathe', 'flow', 'swing', 'slope', 'bulge'] as const
export type Effect = (typeof EFFECTS)[number]
// How strongly each effect plays: 1 as usual, 0.5 gently, 2 twice as much. Flow and swing go faster, the others go
// further.
export type Effects = Partial<Record<Effect, number>>
// ripple: a ring spreading from a point; surge: every dot flares up, then calms down.
export const BURSTS = ['ripple', 'surge'] as const
export type Burst = (typeof BURSTS)[number]

// The backdrop of a scene is part of its content: its shape is in content/schema.ts.
export type { Backdrop }

export type Color = [number, number, number]
// background and dots: one colour per band across the screen, so that any two looks blend band by band.
export type Look = {
  background: Color[]
  dots: Color[]
  angle: number
  size: number
  presence: number
  amounts: Record<Effect, number>
}
export type Shot = { burst: Burst; x: number; y: number; start: number }
export type Dot = { x: number; y: number; seed: number }
export type Grid = { dots: Dot[]; step: number }
// Where the running waves stand: they move at a speed that follows their intensity, so they add up over time.
export type Phases = { flow: number; swing: number }
export type Frame = { look: Look; time: number; phases: Phases; shots: Shot[]; width: number; height: number }

export const BANDS = 16
// Calm on purpose: noticed with pleasure, never loud. The limits below keep any backdrop there, whatever its numbers.
export const BREATH_PERIOD_S = 9
export const RIPPLE_SPEED_PX_PER_S = 220
export const BURST_LIFE_S: Record<Burst, number> = { ripple: 2.6, surge: 2.4 }
export const DOT_RADIUS_SHARE = 0.46 // of the grid step, for a dot at full size
const FLOW_SPEED_PER_S = 1
const SWING_SPEED_PER_S = 0.7
export const MAX_INTENSITY = 1.5 // a stronger effect than this plays as this
export const MAX_DOT_SIZE = 0.7 // of the room a dot has: dots never touch
export const SIZE_RANGE = [0.6, 1.2] as const // the backdrop's own size stays within
// Shares of the dark paper mixed into the subject colours: a muted, dark mood, never loud. Every backdrop is a dark
// variation of its subjects.
const BACKGROUND_PAPER_SHARE = 0.9
const DOTS_PAPER_SHARE = 0.72
const BASE_SIZE = 0.32
const GRID_STEPS = 20 // across the short side of the screen
const MIN_STEP_PX = 16
const RIPPLE_WIDTH_PX = 40
const DOWN = Math.PI / 2
const TAU = Math.PI * 2

export function parseColor(hex: string): Color {
  const channel = (start: number) => Number.parseInt(hex.slice(start, start + 2), 16)
  return [channel(1), channel(3), channel(5)]
}

export function colorOf([red, green, blue]: Color): string {
  return `rgb(${String(Math.round(red))} ${String(Math.round(green))} ${String(Math.round(blue))})`
}

const lerp = (from: number, to: number, share: number) => from + (to - from) * share

export function mix(from: Color, to: Color, share: number): Color {
  return [lerp(from[0], to[0], share), lerp(from[1], to[1], share), lerp(from[2], to[2], share)]
}

// A few colours spread evenly over the bands, blending in between.
export function spread(colors: Color[]): Color[] {
  return Array.from({ length: BANDS }, (_, band) => {
    const position = (band / (BANDS - 1)) * (colors.length - 1)
    const below = Math.floor(position)
    return mix(colors[below], colors[Math.min(below + 1, colors.length - 1)], position - below)
  })
}

function amountsOf(amount: (effect: Effect) => number): Record<Effect, number> {
  return {
    breathe: amount('breathe'),
    flow: amount('flow'),
    swing: amount('swing'),
    slope: amount('slope'),
    bulge: amount('bulge'),
  }
}

// Without a backdrop the grid fades into the paper of the page.
// subjectColors: of every subject a backdrop may name, as the course gives them.
export function lookOf(backdrop: Backdrop | undefined, paper: Color, subjectColors: Record<string, string>): Look {
  if (!backdrop) {
    const plain = spread([paper])
    return { background: plain, dots: plain, angle: DOWN, size: 1, presence: 0, amounts: amountsOf(() => 0) }
  }
  const colors = backdrop.subjects.map((subject) => parseColor(subjectColors[subject]))
  const effects = backdrop.effects ?? {}
  return {
    background: spread(colors.map((color) => mix(color, paper, BACKGROUND_PAPER_SHARE))),
    dots: spread(colors.map((color) => mix(color, paper, DOTS_PAPER_SHARE))),
    angle: ((backdrop.angle ?? 90) * Math.PI) / 180,
    size: Math.min(Math.max(backdrop.size ?? 1, SIZE_RANGE[0]), SIZE_RANGE[1]),
    presence: 1,
    amounts: amountsOf((effect) => effects[effect] ?? 0),
  }
}

// One step of a glide from one look to another: share 0 stays, 1 arrives.
export function approach(from: Look, to: Look, share: number): Look {
  return {
    background: from.background.map((color, band) => mix(color, to.background[band], share)),
    dots: from.dots.map((color, band) => mix(color, to.dots[band], share)),
    angle: lerp(from.angle, to.angle, share),
    size: lerp(from.size, to.size, share),
    presence: lerp(from.presence, to.presence, share),
    amounts: amountsOf((effect) => lerp(from.amounts[effect], to.amounts[effect], share)),
  }
}

// Dots on a square grid that overflows the screen a little, centred. Seeds vary from dot to dot, always the same.
export function gridOf(width: number, height: number): Grid {
  const step = Math.max(MIN_STEP_PX, Math.min(width, height) / GRID_STEPS)
  const columns = Math.ceil(width / step) + 1
  const rows = Math.ceil(height / step) + 1
  const left = (width - (columns - 1) * step) / 2
  const top = (height - (rows - 1) * step) / 2
  const dots = Array.from({ length: columns * rows }, (_, i) => {
    const noise = Math.sin(i * 12.9898) * 43758.5453
    return { x: left + (i % columns) * step, y: top + Math.floor(i / columns) * step, seed: noise - Math.floor(noise) }
  })
  return { dots, step }
}

// The ends of the axis the colours and effects follow: from one edge of the screen to the other, through its centre.
export function axisOf({ look, width, height }: Frame): [number, number, number, number] {
  const dx = Math.cos(look.angle)
  const dy = Math.sin(look.angle)
  const reach = (Math.abs(dx) * width + Math.abs(dy) * height) / 2
  return [width / 2 - dx * reach, height / 2 - dy * reach, width / 2 + dx * reach, height / 2 + dy * reach]
}

// Where a point stands on the axis: -1 at its start, 1 at its end.
function along(frame: Frame, x: number, y: number): number {
  const [startX, startY, endX, endY] = axisOf(frame)
  const dx = endX - startX
  const dy = endY - startY
  return (((x - startX) * dx + (y - startY) * dy) / (dx * dx + dy * dy)) * 2 - 1
}

export function bandOf(frame: Frame, dot: Dot): number {
  return Math.min(Math.max(Math.floor(((along(frame, dot.x, dot.y) + 1) / 2) * BANDS), 0), BANDS - 1)
}

function burstOf(shot: Shot, time: number, dot: Dot): number {
  const age = time - shot.start
  const fade = 1 - age / BURST_LIFE_S[shot.burst]
  if (shot.burst === 'ripple') {
    const gap = Math.hypot(dot.x - shot.x, dot.y - shot.y) - age * RIPPLE_SPEED_PX_PER_S
    return 0.22 * Math.exp(-(gap ** 2) / (2 * RIPPLE_WIDTH_PX ** 2)) * fade
  }
  return 0.3 * fade ** 2 * (0.5 + 0.5 * Math.sin(dot.seed * 99 + age * 5))
}

export function liveShots(shots: Shot[], time: number): Shot[] {
  return shots.filter((shot) => time - shot.start < BURST_LIFE_S[shot.burst])
}

const strength = (amount: number) => Math.min(amount, MAX_INTENSITY)

// The waves move on by one frame.
export function advance(phases: Phases, look: Look, elapsed: number): Phases {
  return {
    flow: phases.flow + elapsed * FLOW_SPEED_PER_S * strength(look.amounts.flow),
    swing: phases.swing + elapsed * SWING_SPEED_PER_S * strength(look.amounts.swing),
  }
}

const breathOf = (time: number) => Math.sin((TAU * time) / BREATH_PERIOD_S)

// Size of a dot, from 0 (gone) to 1 (as big as the grid allows), before the backdrop's own size.
export function dotSize(frame: Frame, dot: Dot): number {
  const { amounts, presence } = frame.look
  const { time, phases } = frame
  const position = along(frame, dot.x, dot.y)
  // A wave at more than 1 goes faster, not higher: past full height the dots would only merge.
  const waves =
    0.1 * strength(amounts.breathe) * breathOf(time) +
    0.14 * Math.min(amounts.flow, 1) * Math.sin(position * 6 - phases.flow) +
    0.14 * Math.min(amounts.swing, 1) * Math.sin(position * 6 - 2 * Math.sin(phases.swing)) -
    0.16 * strength(amounts.slope) * position
  const bursts = frame.shots.reduce((sum, shot) => sum + burstOf(shot, time, dot), 0)
  return Math.min(Math.max(BASE_SIZE + waves + bursts, 0), MAX_DOT_SIZE) * presence
}

// Where a dot is drawn: pushed away from the centre by the bulge, most in the middle, not at all at the corners.
export function displace(frame: Frame, dot: Dot): [number, number] {
  const centerX = frame.width / 2
  const centerY = frame.height / 2
  const dx = dot.x - centerX
  const dy = dot.y - centerY
  const reach = centerX ** 2 + centerY ** 2
  const push =
    1 +
    strength(frame.look.amounts.bulge) * 0.07 * (1 - (dx * dx + dy * dy) / reach) * (0.7 + 0.3 * breathOf(frame.time))
  return [centerX + dx * push, centerY + dy * push]
}
