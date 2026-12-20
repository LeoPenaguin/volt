import type { Feel } from '#lib/haptics.ts'
import type { DiagramName } from './names.ts'
import Bucket from './Bucket.svelte'
import Circuit from './Circuit.svelte'
import Direction from './Direction.svelte'
import FlowRate from './FlowRate.svelte'
import Layers from './Layers.svelte'
import Narrowing from './Narrowing.svelte'
import ShortCircuit from './ShortCircuit.svelte'
import EverydayFloors from './EverydayFloors.svelte'
import InAndOut from './InAndOut.svelte'
import OpenLoop from './OpenLoop.svelte'
import ThinWire from './ThinWire.svelte'
import TwoBuckets from './TwoBuckets.svelte'
import TwoTanks from './TwoTanks.svelte'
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
  'everyday-floors': EverydayFloors,
  'in-and-out': InAndOut,
  'open-loop': OpenLoop,
  'thin-wire': ThinWire,
  'two-buckets': TwoBuckets,
  'two-tanks': TwoTanks,
  'water-pipe': WaterPipe,
  'water-tower': WaterTower,
} satisfies Record<DiagramName, unknown>

// What each step shows, felt as the reader scrolls down to it, from the second step on: the first one arrives with
// the scene, felt as a new scene.
export const STEP_FEELS: Record<DiagramName, Feel[]> = {
  bucket: ['appear', 'appear'], // water builds up in the bucket
  circuit: ['appear', 'disappear'], // the lamp lights, then goes out
  direction: ['tick'], // the same current, now back and forth
  'flow-rate': ['appear', 'appear'], // drops, then many more drops
  layers: ['appear', 'appear', 'appear', 'appear'], // a floor on top of the others
  narrowing: ['disappear'], // much less water gets through
  'short-circuit': ['danger', 'disappear'], // the current gets out of hand, then the fuse cuts everything
  'everyday-floors': ['appear', 'appear', 'appear'], // an object on the next floor
  'in-and-out': ['appear', 'appear'], // the electrons come out, then the counts
  'open-loop': ['disappear'], // the lamp goes out
  'thin-wire': ['appear', 'tick'], // the thin wire glows; the thick one stays as it was
  'two-buckets': ['appear', 'appear'], // water builds up in both
  'two-tanks': ['appear', 'tick'], // the water runs; then a bird, and nothing runs
  'water-pipe': ['appear', 'appear'], // water fills the pipe, then flows
  'water-tower': ['appear'], // the water spurts further
}
