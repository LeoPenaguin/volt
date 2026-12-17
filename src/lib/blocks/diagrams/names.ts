// The names scenes give their diagrams, apart from the components: the content schema reads them without Svelte.
export const DIAGRAM_NAMES = [
  'bucket',
  'circuit',
  'direction',
  'flow-rate',
  'layers',
  'narrowing',
  'short-circuit',
  'water-pipe',
  'water-tower',
] as const

export type DiagramName = (typeof DIAGRAM_NAMES)[number]
