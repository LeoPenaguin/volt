import Circuit from './Circuit.svelte'
import Layers from './Layers.svelte'
import WaterPipe from './WaterPipe.svelte'

// Diagrams by the name scenes give them.
export const DIAGRAMS = { circuit: Circuit, layers: Layers, 'water-pipe': WaterPipe }

export type DiagramName = keyof typeof DIAGRAMS
