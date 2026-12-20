<!-- The small picture on a notion's card: one of its diagrams held still at its most telling step or, without one, dots
     in the colours of its subjects. Decorative: the card says the same in words. -->
<script lang="ts">
  import { SUBJECT_COLORS } from '#lib/content/course.ts'
  import type { Notion } from '#lib/content/schema.ts'
  import { DIAGRAMS } from './diagrams/index.ts'

  let { notion }: { notion: Notion } = $props()

  const Drawing = $derived(notion.cover && DIAGRAMS[notion.cover.diagram])
  const subjects = $derived([
    ...new Set(
      notion.scenes.flatMap((scene) => ('backdrop' in scene && scene.backdrop ? scene.backdrop.subjects : [])),
    ),
  ])
  // Darkened like the backdrops, a little less since the picture is small. Doubled: a gradient needs two stops.
  const stops = $derived(
    subjects.flatMap((subject) => {
      const color = `color-mix(in oklab, ${SUBJECT_COLORS[subject]} 60%, var(--paper))`
      return [color, color]
    }),
  )
</script>

<div aria-hidden="true" class="h-40 overflow-hidden bg-background">
  {#if Drawing && notion.cover}
    <div class="mx-auto h-full max-w-48 py-3"><Drawing step={notion.cover.step} playing={false} label="" /></div>
  {:else}
    <div
      data-testid="dots"
      class="dots size-full"
      style:background-image={`linear-gradient(to right, ${stops.join(', ')})`}
    ></div>
  {/if}
</div>

<style>
  .dots {
    mask: radial-gradient(circle, #000 5px, transparent 5.5px) center / 20px 20px;
  }
</style>
