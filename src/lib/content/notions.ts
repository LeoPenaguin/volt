import type { Scene } from '#lib/blocks/types.ts'
import { alternating } from './notions/alternating.ts'
import { circuit } from './notions/circuit.ts'
import { current } from './notions/current.ts'
import { energy } from './notions/energy.ts'
import { introduction } from './notions/introduction.ts'
import { layers } from './notions/layers.ts'
import { power } from './notions/power.ts'
import { resistance } from './notions/resistance.ts'
import { safety } from './notions/safety.ts'
import { tension } from './notions/tension.ts'

export type Notion = { slug: string; title: string; summary: string; scenes: Scene[] }

// One file per notion in notions/, listed in the order of the home grid.
export const NOTIONS: Notion[] = [
  introduction,
  layers,
  circuit,
  current,
  tension,
  resistance,
  power,
  energy,
  alternating,
  safety,
]

export function findNotion(slug: string): Notion | undefined {
  return NOTIONS.find((notion) => notion.slug === slug)
}
