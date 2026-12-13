// Scene descriptions: the data a notion is written in. Keys in English, displayed texts in French.
import type { Quantity } from '#lib/calculator.ts'
import type { DiagramName } from './diagrams/index.ts'

export type SideNoteContent = { label: string; text: string }

// How diagram captions move while the reader scrolls down: up with the page, or sideways from the right.
export type CaptionMotion = 'rise' | 'slide'

export type Scene =
  // home: label of a link back to the notion grid.
  | { id: string; type: 'title'; text: string; note?: SideNoteContent; home?: string }
  // quantities: first × second = third; the reader picks which one is calculated.
  | { id: string; type: 'calculator'; text: string; note?: SideNoteContent; quantities: Quantity[] }
  // label: what the drawing shows, for screen readers; steps: one caption per step.
  | { id: string; type: 'diagram'; diagram: DiagramName; label: string; steps: string[]; captions?: CaptionMotion }
