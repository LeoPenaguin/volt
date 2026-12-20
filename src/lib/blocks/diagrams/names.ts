// The names scenes give their diagrams, apart from the components: the content schema reads them without Svelte.
export const DIAGRAM_NAMES = [
  'bucket',
  'circuit',
  'direction',
  'everyday-floors',
  'flow-rate',
  'in-and-out',
  'layers',
  'narrowing',
  'open-loop',
  'short-circuit',
  'thin-wire',
  'two-buckets',
  'two-tanks',
  'water-pipe',
  'water-tower',
] as const

export type DiagramName = (typeof DIAGRAM_NAMES)[number]
