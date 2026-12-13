<!-- Scrollytelling: the diagram stays pinned at the top while one caption per step scrolls over it. The step is the one
     whose caption crosses the middle of the screen. -->
<script lang="ts">
  import { observeMiddle } from '#lib/observeMiddle.ts'
  import { DIAGRAMS, type DiagramName } from './diagrams/index.ts'

  type Props = { diagram: DiagramName; label: string; steps: string[] }

  let { diagram, label, steps }: Props = $props()
  let step = $state(0)
  let onScreen = $state(false)
  let root: HTMLElement
  const captions: HTMLElement[] = $state([])
  const Drawing = $derived(DIAGRAMS[diagram])

  $effect(() =>
    observeMiddle(captions, (index) => {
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
  <div class="sticky top-0 flex h-dvh justify-center px-6 pt-[max(env(safe-area-inset-top),4rem)]">
    <Drawing {step} playing={onScreen} {label} />
  </div>
  <ol class="mt-[-100dvh]">
    {#each steps as caption, index (index)}
      <li
        bind:this={captions[index]}
        class="relative flex h-dvh snap-start items-end px-6 pb-[max(env(safe-area-inset-bottom),3rem)]"
      >
        <p class="mx-auto max-w-xl border-2 border-foreground bg-background p-4 text-xl font-semibold">{caption}</p>
      </li>
    {/each}
  </ol>
</div>
