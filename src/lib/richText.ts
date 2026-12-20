// Scene texts carry a light markup for the inline components:
//   [[tension]] or [[tension|tensions]]   glossary term, with an optional displayed form
//   ==multiplier==                        highlighted words
//   **ici** / *ici*                       bold / italic words
//   {12 V}                                value and unit, kept together
//   [revoir le circuit](tension#water-loop)  link to a scene of a notion

import { UNITS, type Unit } from '#lib/content/course.ts'

export type Segment =
  | { type: 'text'; text: string }
  | { type: 'term'; term: string; label: string }
  | { type: 'emphasis'; tag: 'mark' | 'strong' | 'em'; text: string }
  | { type: 'value'; amount: string; unit: string }
  | { type: 'link'; label: string; notion: string; scene: string }

const MARKUP =
  /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]|==([^=]+)==|\*\*([^*]+)\*\*|\*([^*]+)\*|\{([\d,.\u202f]+) ([^}]+)\}|\[([^\]]+)\]\(([^)#]+)#([^)]+)\)/g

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
  const [, term, termLabel, marked, bold, italic, amount, unit, label, notion, scene] = match as unknown as (
    string | undefined
  )[]
  if (term !== undefined) return { type: 'term', term, label: termLabel ?? term }
  if (marked !== undefined) return { type: 'emphasis', tag: 'mark', text: marked }
  if (bold !== undefined) return { type: 'emphasis', tag: 'strong', text: bold }
  if (italic !== undefined) return { type: 'emphasis', tag: 'em', text: italic }
  if (amount !== undefined) return { type: 'value', amount, unit: String(unit) }
  return { type: 'link', label: String(label), notion: String(notion), scene: String(scene) }
}

export function isKnownUnit(unit: string): unit is Unit {
  return unit in UNITS
}

// French plural from 2 on: « 1,5 volt », « 12 volts », « 2 300 watts ».
export function spokenValue(amount: string, unit: string): string {
  const [one, many] = isKnownUnit(unit) ? UNITS[unit] : [unit, unit]
  return `${amount} ${Number(amount.replace(/\s/g, '').replace(',', '.')) >= 2 ? many : one}`
}
