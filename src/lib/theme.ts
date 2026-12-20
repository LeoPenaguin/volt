// The three colours of a notion: the ground, the interface laid on it, and a very pale tint for what glows or flows.
// Everything else (cards, buttons, drawings) derives from these in routes/layout.css, under [data-flat].
import { mix, parseColor, type Color } from './dotField.ts'

const BLACK: Color = [0, 0, 0]
const WHITE: Color = [255, 255, 255]
// WCAG AA asks for 4.5. Hardly more: the darker the ink, the more it looks black. Under 4.58, what black or white
// reaches on any colour at all, so there is always a shade that fits.
const INK_CONTRAST = 4.55
const SHADES = 100
const DEEP_BLACK_SHARE = 0.8
const LIGHT_WHITE_SHARE = 0.8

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
type Colors = { color?: string; tone?: (typeof TONES)[number]; accent?: string; light?: string }

// The style to set on an element that wears data-flat. accent: the other colour of the pair, the interface when bright,
// the ground when deep; light: the pale tint. Without them, worked out from the colour. --dark is the darker of the
// pair: what is drawn over the pale tint.
export function themeOf({ color, tone, accent, light }: Colors): string | undefined {
  if (color === undefined) return undefined
  const { ground, ui } = tone === 'deep' ? deep(color, accent) : bright(color, accent)
  const dark = luminance(ground) < luminance(ui) ? ground : ui
  const pale = light ?? hexOf(mix(parseColor(color), WHITE, LIGHT_WHITE_SHARE))
  return `--ground: ${ground}; --ui: ${ui}; --light: ${pale}; --dark: ${dark}`
}

// The colour itself as the ground.
function bright(color: string, accent?: string) {
  const dark = contrast(color, hexOf(BLACK)) >= contrast(color, hexOf(WHITE))
  const ui =
    accent ??
    (dark
      ? shadeOn(color, vividOf(parseColor(color)), BLACK, INK_CONTRAST)
      : shadeOn(color, parseColor(color), WHITE, INK_CONTRAST))
  return { ground: color, ui }
}

// The other way round: a very dark shade as the ground, the colour itself on it, lightened only if it does not read.
function deep(color: string, accent?: string) {
  const ground = accent ?? hexOf(mix(vividOf(parseColor(color)), BLACK, DEEP_BLACK_SHARE))
  return { ground, ui: shadeOn(ground, parseColor(color), WHITE, INK_CONTRAST) }
}
