<!-- Scrollytelling: the diagram stays pinned and still while the reader scrolls down, one screen per step. The step is
     the one whose screen crosses the middle of the screen. Nothing passes over the drawing: the scroll is vertical, the
     captions slide sideways in step with it, under the drawing. -->
<script lang="ts">
  import { feel } from '#lib/haptics.ts'
  import { observeMiddle } from '#lib/observeMiddle.ts'
  import { DIAGRAMS, STEP_FEELS } from './diagrams/index.ts'
  import type { DiagramName } from './diagrams/names.ts'
  import RichText from './inline/RichText.svelte'

  type Props = { diagram: DiagramName; label: string; steps: string[] }

  let { diagram, label, steps }: Props = $props()
  let step = $state(0)
  let onScreen = $state(false)
  let root: HTMLElement
  const stepScreens: (HTMLElement | null)[] = $state([])
  const Drawing = $derived(DIAGRAMS[diagram])
  // Each step screen names a scroll timeline that drives its sliding caption.
  const timelines = $derived(steps.map((_, index) => `--step-${String(index)}`))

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

<div bind:this={root} style:timeline-scope={timelines.join(', ')}>
  <div
    class="sticky top-0 flex h-dvh flex-col items-center overflow-x-clip px-6 pt-[max(env(safe-area-inset-top),4rem)] pb-[max(env(safe-area-inset-bottom),3rem)]"
  >
    <!-- The drawing takes the room left above the captions, and shrinks rather than slip under them. -->
    <div class="flex min-h-0 w-full max-w-xs flex-1 justify-center pb-4">
      <Drawing {step} playing={onScreen} {label} />
    </div>
    <ol class="grid w-full max-w-xl">
      {#each steps as caption, index (index)}
        <li
          class="slide-caption col-start-1 row-start-1 self-end"
          data-active={index === step}
          data-last={index === steps.length - 1}
          style:animation-timeline={timelines[index]}
        >
          <p class="frame bg-card p-4 text-xl font-semibold shadow-soft"><RichText text={caption} /></p>
        </li>
      {/each}
    </ol>
  </div>
  <!-- One empty screen per step, to scroll through; screen readers get the captions above. -->
  <ol class="mt-[-100dvh]" aria-hidden="true">
    {#each timelines as timeline, index (timeline)}
      <li bind:this={stepScreens[index]} class="h-dvh snap-start" style:view-timeline-name={timeline}></li>
    {/each}
  </ol>
</div>

<style>
  /* The step screen's view timeline runs from 0 % (entering at the bottom) through 50 % (filling the screen) to 100 %
     (leaving at the top): the caption comes in from the right, stops, then leaves to the left. Transform only. */
  .slide-caption {
    animation: caption-slide linear both;
  }

  /* The last caption stays where it stopped: once the steps are over, it leaves upwards with the drawing, not sideways. */
  .slide-caption[data-last='true'] {
    animation-name: caption-slide-in;
  }

  @keyframes caption-slide-in {
    from {
      transform: translateX(100vw);
    }
    50%,
    to {
      transform: none;
    }
  }

  @keyframes caption-slide {
    from {
      transform: translateX(100vw);
    }
    50% {
      transform: none;
    }
    to {
      transform: translateX(-100vw);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .slide-caption {
      animation-name: caption-fade;
    }

    .slide-caption[data-last='true'] {
      animation-name: caption-fade-in;
    }
  }

  @keyframes caption-fade-in {
    0%,
    40% {
      opacity: 0;
    }
    50%,
    100% {
      opacity: 1;
    }
  }

  @keyframes caption-fade {
    0%,
    40% {
      opacity: 0;
    }
    50% {
      opacity: 1;
    }
    60%,
    100% {
      opacity: 0;
    }
  }

  /* Without scroll-driven animations (Firefox for now): only the current caption shows. */
  @supports not (animation-timeline: view()) {
    .slide-caption[data-active='false'] {
      visibility: hidden;
    }
  }
</style>
