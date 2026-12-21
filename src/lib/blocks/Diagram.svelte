<!-- Scrollytelling: the diagram stays pinned and still while the reader scrolls down, one screen per step. The step is
     the one whose screen crosses the middle of the screen. The captions are a pile of cards under the drawing. -->
<script lang="ts">
  import { feel } from '#lib/haptics.ts'
  import { observeMiddle } from '#lib/observeMiddle.ts'
  import { DIAGRAMS, STEP_FEELS } from './diagrams/index.ts'
  import type { DiagramName } from './diagrams/names.ts'
  import RichText from './inline/RichText.svelte'

  type Props = { diagram: DiagramName; label: string; steps: string[] }

  // The cards waiting under the current one: how far each sticks out, how much it shrinks, how faint it is.
  const PILE_GAP_PX = 8
  const PILE_SHRINK = 0.05
  const PILE_OPACITIES = [0.5, 0.25]

  // depth: 0 for the card being read, 1 for the next one; below 0, already read and off the screen.
  function placeOf(depth: number): string {
    if (depth < 0) return 'translateX(-110vw) rotate(-8deg)'
    const level = Math.min(depth, PILE_OPACITIES.length)
    return `translateY(${String(level * PILE_GAP_PX)}px) scale(${String(1 - level * PILE_SHRINK)})`
  }

  let { diagram, label, steps }: Props = $props()
  let step = $state(0)
  let onScreen = $state(false)
  let root: HTMLElement
  const stepScreens: (HTMLElement | null)[] = $state([])
  const Drawing = $derived(DIAGRAMS[diagram])

  $effect(() =>
    observeMiddle(stepScreens, (index) => {
      // Felt going down, as the drawing shows it; going back up is only one notch back.
      if (index > step) feel(STEP_FEELS[diagram][index - 1] ?? 'tick')
      else if (index < step) feel('tick')
      step = index
    }),
  )

  $effect(() => {
    const observer = new IntersectionObserver((entries) => {
      onScreen = entries.some(({ isIntersecting }) => isIntersecting)
    })
    observer.observe(root)
    return () => {
      observer.disconnect()
    }
  })
</script>

<div bind:this={root}>
  <div
    class="sticky top-0 mx-auto flex h-(--scene-height) max-w-xl flex-col gap-5 pt-(--screen-top) pr-[max(env(safe-area-inset-right),1.5rem)] pb-(--screen-bottom) pl-[max(env(safe-area-inset-left),1.5rem)]"
  >
    <!-- The drawing takes the room left above the card, and shrinks rather than slip under it. -->
    <div class="min-h-0 w-full flex-1">
      <Drawing {step} playing={onScreen} {label} />
    </div>
    <!-- A pile of cards, all as tall as the longest caption: the one read is thrown aside, the next ones, two at most, stick out below. -->
    <ol class="grid w-full pb-4">
      {#each steps as caption, index (index)}
        {@const depth = index - step}
        <!-- Covered, not hidden: screen readers read every caption. Tabbing to a link in one brings its step up. -->
        <li
          class="frame col-start-1 row-start-1 origin-bottom bg-card px-5.5 py-5 text-[1.1875rem]/[1.4] font-semibold transition duration-500 ease-out data-[active=false]:pointer-events-none motion-reduce:transition-none"
          data-active={depth === 0}
          style:z-index={steps.length - index}
          style:transform={placeOf(depth)}
          style:opacity={depth > 0 ? (PILE_OPACITIES[depth - 1] ?? 0) : 1}
          onfocusin={() => {
            if (depth !== 0) stepScreens[index]?.scrollIntoView()
          }}
        >
          <div class="transition-opacity duration-300 motion-reduce:transition-none" style:opacity={depth > 0 ? 0 : 1}>
            <!-- Screen readers already count the items of the list. -->
            <span aria-hidden="true" class="float-right ml-3 font-display text-sm/[1.65rem] font-bold">
              {`${String(index + 1)}/${String(steps.length)}`}
            </span>
            <RichText text={caption} />
          </div>
        </li>
      {/each}
    </ol>
  </div>
  <!-- One empty screen per step, to scroll through; screen readers get the captions above. -->
  <ol class="-mt-(--scene-height)" aria-hidden="true">
    {#each steps, index (index)}
      <li bind:this={stepScreens[index]} class="h-(--scene-height) snap-start snap-always"></li>
    {/each}
  </ol>
</div>
