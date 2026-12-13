import Bucket from './Bucket.svelte'
import Circuit from './Circuit.svelte'
import Direction from './Direction.svelte'
import FlowRate from './FlowRate.svelte'
import Layers from './Layers.svelte'
import Narrowing from './Narrowing.svelte'
import ShortCircuit from './ShortCircuit.svelte'
import WaterPipe from './WaterPipe.svelte'
import WaterTower from './WaterTower.svelte'

// Diagrams by the name scenes give them.
export const DIAGRAMS = {
  bucket: Bucket,
  circuit: Circuit,
  direction: Direction,
  'flow-rate': FlowRate,
  layers: Layers,
  narrowing: Narrowing,
  'short-circuit': ShortCircuit,
  'water-pipe': WaterPipe,
  'water-tower': WaterTower,
}

export type DiagramName = keyof typeof DIAGRAMS
