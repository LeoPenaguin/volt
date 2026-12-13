import WaterPipe from './WaterPipe.svelte'

// Diagrams by the name scenes give them.
export const DIAGRAMS = { 'water-pipe': WaterPipe }

export type DiagramName = keyof typeof DIAGRAMS
