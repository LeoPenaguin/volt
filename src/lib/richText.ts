// Scene texts carry a light markup for the inline components:
//   [[tension]] or [[tension|tensions]]   glossary term, with an optional displayed form
//   ==multiplier==                        highlighted words
//   {12 V}                                value and unit, kept together
//   [revoir le circuit](tension#water-loop)  link to a scene of a notion

export type Segment =
  | { type: 'text'; text: string }
  | { type: 'term'; term: string; label: string }
  | { type: 'mark'; text: string }
  | { type: 'value'; amount: string; unit: string }
  | { type: 'link'; label: string; notion: string; scene: string }

const MARKUP =
  /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]|==([^=]+)==|\{([\d,.\u202f]+) ([^}]+)\}|\[([^\]]+)\]\(([^)#]+)#([^)]+)\)/g

export function parseRichText(text: string): Segment[] {
  const segments: Segment[] = []
  let end = 0
  for (const match of text.matchAll(MARKUP)) {
    if (match.index > end) segments.push({ type: 'text', text: text.slice(end, match.index) })
    segments.push(toSegment(match))
    end = match.index + match[0].length
  }
  if (end < text.length) segments.push({ type: 'text', text: text.slice(end) })
  return segments
}

function toSegment(match: RegExpMatchArray): Segment {
  const [, term, termLabel, marked, amount, unit, label, notion, scene] = match as unknown as (string | undefined)[]
  if (term !== undefined) return { type: 'term', term, label: termLabel ?? term }
  if (marked !== undefined) return { type: 'mark', text: marked }
  if (amount !== undefined) return { type: 'value', amount, unit: String(unit) }
  return { type: 'link', label: String(label), notion: String(notion), scene: String(scene) }
}

export const UNIT_NAMES = ['V', 'A', 'mA', 'W', 'kW', 'h', 'Wh', 'kWh', 'Hz', 'Ω'] as const
export type Unit = (typeof UNIT_NAMES)[number]

// Unit names read out by screen readers, singular and plural.
const UNITS: Record<Unit, [string, string]> = {
  V: ['volt', 'volts'],
  A: ['ampère', 'ampères'],
  mA: ['milliampère', 'milliampères'],
  W: ['watt', 'watts'],
  kW: ['kilowatt', 'kilowatts'],
  h: ['heure', 'heures'],
  Wh: ['wattheure', 'wattheures'],
  kWh: ['kilowattheure', 'kilowattheures'],
  Hz: ['hertz', 'hertz'],
  Ω: ['ohm', 'ohms'],
}

export function isKnownUnit(unit: string): unit is Unit {
  return unit in UNITS
}

// French plural from 2 on: « 1,5 volt », « 12 volts », « 2 300 watts ».
export function spokenValue(amount: string, unit: string): string {
  const [one, many] = isKnownUnit(unit) ? UNITS[unit] : [unit, unit]
  return `${amount} ${Number(amount.replace(/\s/g, '').replace(',', '.')) >= 2 ? many : one}`
}
