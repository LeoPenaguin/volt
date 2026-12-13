// Scene descriptions: the data a notion is written in. Keys in English, displayed texts in French.
import type { DiagramName } from './diagrams/index.ts'

export type SideNoteContent = { label: string; text: string }

// How diagram captions move while the reader scrolls down: up with the page, or sideways from the right.
export type CaptionMotion = 'rise' | 'slide'

export type Scene =
  | { id: string; type: 'title'; text: string; note?: SideNoteContent }
  // label: what the drawing shows, for screen readers; steps: one caption per step.
  | { id: string; type: 'diagram'; diagram: DiagramName; label: string; steps: string[]; captions?: CaptionMotion }
