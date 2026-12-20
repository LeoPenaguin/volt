// Scene texts carry a light markup for the inline components:
//   [[tension]] or [[tension|tensions]]   glossary term, with an optional displayed form
//   ==multiplier==                        highlighted words
//   **ici** / *ici*                       bold / italic words
//   {12 V}                                value and unit, kept together
//   [revoir le circuit](tension#water-loop)  link to a scene of a notion

import { UNIT_NAMES, UNITS, type Unit } from '#lib/content/course.ts'

export type Segment =
  | { type: 'text'; text: string }
  | { type: 'term'; term: string; label: string }
  | { type: 'emphasis'; tag: 'mark' | 'strong' | 'em'; text: string }
  | { type: 'value'; amount: string; unit: string }
  | { type: 'link'; label: string; notion: string; scene: string }

const MARKUP =
  /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]|==([^=]+)==|\*\*([^*]+)\*\*|\*([^*]+)\*|\{([\d,.\u202f]+) ([^}]+)\}|\[([^\]]+)\]\(([^)#]+)#([^)]+)\)/g

// French typography: no line break before : ; ? ! », after «, inside a number or between a number and its unit. Not in
// {12 V}, which the markup reads with its plain space.
const UNBREAKABLE = new RegExp(
  String.raw`(?<=«) | (?=[:;?!»])|(?<=\d) (?=\d{3}(?!\d)|%|(?:${UNIT_NAMES.join('|')})(?![\p{L}}]))`,
  'gu',
)

export function parseRichText(source: string): Segment[] {
  const text = source.replace(UNBREAKABLE, '\u00a0')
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

// Terms and values are boxes of their own: a line may break right before or after one, leaving « l' » or a full stop
// alone. Groups each box with the letters and marks it touches, to be kept on one line.
export function groupUnbroken(segments: Segment[]): Segment[][] {
  const groups: Segment[][] = []
  let joins = false // the next segment touches the last group
  segments.forEach((segment, i) => {
    if (segment.type !== 'text') {
      if (joins) groups[groups.length - 1].push(segment)
      else groups.push([segment])
      joins = false
      return
    }
    const [head, body, tail] = cutAround(segment.text, isBox(segments[i - 1]), isBox(segments[i + 1]))
    if (head) groups[groups.length - 1].push({ type: 'text', text: head })
    if (body) groups.push([{ type: 'text', text: body }])
    if (tail) groups.push([{ type: 'text', text: tail }])
    joins = tail !== '' || (head !== '' && body === '')
  })
  return groups
}

const isBox = (segment?: Segment) => segment?.type === 'term' || segment?.type === 'value'

// A text between two segments: what touches the box before, what stands free, what touches the box after.
function cutAround(text: string, afterBox: boolean, beforeBox: boolean): [string, string, string] {
  const [first] = text.split(/[ \n]/, 1)
  const head = afterBox ? first : ''
  const rest = text.slice(head.length)
  const tail = beforeBox ? rest.slice(Math.max(rest.lastIndexOf(' '), rest.lastIndexOf('\n')) + 1) : ''
  return [head, rest.slice(0, rest.length - tail.length), tail]
}

export function isKnownUnit(unit: string): unit is Unit {
  return unit in UNITS
}

// French plural from 2 on: « 1,5 volt », « 12 volts », « 2 300 watts ».
export function spokenValue(amount: string, unit: string): string {
  const [one, many] = isKnownUnit(unit) ? UNITS[unit] : [unit, unit]
  return `${amount} ${Number(amount.replace(/\s/g, '').replace(',', '.')) >= 2 ? many : one}`
}
