<!-- Scrollytelling: the diagram stays pinned at the top while the reader scrolls down, one screen per step. The step is
     the one whose screen crosses the middle of the screen. The scroll is always vertical; the captions either rise with
     it ('rise') or slide sideways in step with it ('slide'). -->
<script lang="ts">
  import { observeMiddle } from '#lib/observeMiddle.ts'
  import { DIAGRAMS, type DiagramName } from './diagrams/index.ts'
  import RichText from './inline/RichText.svelte'
  import type { CaptionMotion } from './types.ts'

  type Props = { diagram: DiagramName; label: string; steps: string[]; captions?: CaptionMotion }

  let { diagram, label, steps, captions = 'rise' }: Props = $props()
  let step = $state(0)
  let onScreen = $state(false)
  let root: HTMLElement
  const stepScreens: (HTMLElement | null)[] = $state([])
  const Drawing = $derived(DIAGRAMS[diagram])
  // Each step screen names a scroll timeline that drives its sliding caption.
  const timelines = $derived(steps.map((_, index) => `--step-${String(index)}`))

  $effect(() =>
    observeMiddle(stepScreens, (index) => {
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
    <Drawing {step} playing={onScreen} {label} />
    {#if captions === 'slide'}
      <ol class="mt-auto grid w-full max-w-xl">
        {#each steps as caption, index (index)}
          <li
            class="slide-caption col-start-1 row-start-1 self-end"
            data-active={index === step}
            style:animation-timeline={timelines[index]}
          >
            <p class="frame bg-card p-4 text-xl font-semibold shadow-hard"><RichText text={caption} /></p>
          </li>
        {/each}
      </ol>
    {/if}
  </div>
  <ol class="mt-[-100dvh]" aria-hidden={captions === 'slide'}>
    {#each steps as caption, index (index)}
      <li
        bind:this={stepScreens[index]}
        class="flex h-dvh snap-start items-end px-6 pb-[max(env(safe-area-inset-bottom),3rem)]"
        style:view-timeline-name={timelines[index]}
      >
        {#if captions === 'rise'}
          <p class="frame mx-auto max-w-xl bg-card p-4 text-xl font-semibold shadow-hard">
            <RichText text={caption} />
          </p>
        {/if}
      </li>
    {/each}
  </ol>
</div>

<style>
  /* The step screen's view timeline runs from 0 % (entering at the bottom) through 50 % (filling the screen) to 100 %
     (leaving at the top): the caption comes in from the right, stops, then leaves to the left. Transform only. */
  .slide-caption {
    animation: caption-slide linear both;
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
