// The flat colour of a notion and its ink, always a shade of that same colour: dark on a bright one, light on a deep one.
// Everything else (cards, lines, buttons) derives from these in routes/layout.css, under [data-flat].
import { mix, parseColor, type Color } from './dotField.ts'

const BLACK: Color = [0, 0, 0]
const WHITE: Color = [255, 255, 255]
// WCAG AA asks for 4.5. Hardly more: the darker the ink, the more it looks black. Under 4.58, what black or white
// reaches on any colour at all, so there is always a shade that fits.
const INK_CONTRAST = 4.55
const SHADES = 100
const DEEP_BLACK_SHARE = 0.8
const DEEP_INK_CONTRAST = 10 // plain text on the dark paper, and still comfortable on its cards

const hexOf = (color: Color) => `#${color.map((channel) => Math.round(channel).toString(16).padStart(2, '0')).join('')}`

// WCAG relative luminance, from 0 (black) to 1 (white).
function luminance(hex: string): number {
  const [red, green, blue] = parseColor(hex).map((value) => {
    const share = value / 255
    return share <= 0.04045 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue
}

export function contrast(first: string, second: string): number {
  const [low, high] = [luminance(first), luminance(second)].sort((one, other) => one - other)
  return (high + 0.05) / (low + 0.05)
}

// The shade nearest to a colour, on its way to black or white, that reaches a contrast on the paper.
function shadeOn(paper: string, from: Color, end: Color, target: number): string {
  const shades = Array.from({ length: SHADES + 1 }, (_, i) => hexOf(mix(from, end, i / SHADES)))
  return shades[shades.findIndex((shade) => contrast(paper, shade) >= target)]
}

// Without its share of grey: its hue still shows in the dark.
function vividOf(color: Color): Color {
  const grey = Math.min(...color)
  return color.map((channel) => channel - grey) as Color
}

export const TONES = ['bright', 'deep'] as const
type Colors = { color?: string; tone?: (typeof TONES)[number]; accent?: string }

// The style to set on an element that wears data-flat. lift: what cards are tinted with, away from the ink, so that
// text reads even better on them. accent: the other colour of the pair, the ink when bright, the paper when deep;
// without it, worked out from the first.
export function themeOf({ color, tone, accent }: Colors): string | undefined {
  if (color === undefined) return undefined
  return tone === 'deep' ? deep(color, accent) : bright(color, accent)
}

// The colour itself as the paper.
function bright(color: string, accent?: string): string {
  const dark = contrast(color, hexOf(BLACK)) >= contrast(color, hexOf(WHITE))
  const ink =
    accent ??
    (dark
      ? shadeOn(color, vividOf(parseColor(color)), BLACK, INK_CONTRAST)
      : shadeOn(color, parseColor(color), WHITE, INK_CONTRAST))
  return `--paper: ${color}; --ink: ${ink}; --lift: ${hexOf(dark ? WHITE : BLACK)}`
}

// The other way round: a very dark shade as the paper, a light tint to read, and the colour itself where it strikes
// (titles, buttons, shapes), lightened only if it does not read.
function deep(color: string, accent?: string): string {
  const paper = accent ?? hexOf(mix(vividOf(parseColor(color)), BLACK, DEEP_BLACK_SHARE))
  const ink = shadeOn(paper, parseColor(color), WHITE, DEEP_INK_CONTRAST)
  const strong = shadeOn(paper, parseColor(color), WHITE, INK_CONTRAST)
  return `--paper: ${paper}; --ink: ${ink}; --lift: ${color}; --headline: ${strong}; --highlight: ${strong}; --shape: ${strong}`
}
