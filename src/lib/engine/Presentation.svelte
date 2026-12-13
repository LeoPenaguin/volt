<!-- Full-screen presentation: scenes one under the other, snapped scroll, thin progress bar and an exit link.
     Knows nothing about blocks: the caller renders each scene through the `scene` snippet. -->
<script lang="ts" generics="TScene extends { id: string }">
  import XIcon from '@lucide/svelte/icons/x'
  import type { Snippet } from 'svelte'
  import { resolve } from '$app/paths'
  import { observeMiddle } from '#lib/observeMiddle.ts'

  type Props = { title: string; scenes: TScene[]; scene: Snippet<[TScene]> }

  let { title, scenes, scene }: Props = $props()
  let current = $state(0)
  const sections: HTMLElement[] = $state([])

  $effect(() =>
    observeMiddle(sections, (index) => {
      current = index
    }),
  )
</script>

<div class="fixed inset-0">
  <h1 class="sr-only">{title}</h1>
  <p class="sr-only" aria-live="polite">{`Scène ${String(current + 1)} sur ${String(scenes.length)}`}</p>

  <header
    class="absolute inset-x-0 top-0 z-10 flex items-center gap-3 pt-[max(env(safe-area-inset-top),0.75rem)] pr-[max(env(safe-area-inset-right),1rem)] pl-[max(env(safe-area-inset-left),1rem)]"
  >
    <div
      class="h-1 flex-1 overflow-hidden bg-foreground/15"
      role="progressbar"
      aria-label="Progression"
      aria-valuemin={1}
      aria-valuemax={scenes.length}
      aria-valuenow={current + 1}
    >
      <div
        class="h-full origin-left bg-foreground transition-transform motion-reduce:transition-none"
        style:transform={`scaleX(${String((current + 1) / scenes.length)})`}
      ></div>
    </div>
    <a href={resolve('/')} class="grid size-11 place-items-center" aria-label="Quitter la présentation">
      <XIcon aria-hidden="true" />
    </a>
  </header>

  <main class="h-dvh snap-y snap-mandatory overflow-y-auto">
    {#each scenes as item, index (item.id)}
      <section id={item.id} bind:this={sections[index]} class="snap-start">
        {@render scene(item)}
      </section>
    {/each}
  </main>
</div>
