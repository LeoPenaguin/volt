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
  const sections: (HTMLElement | null)[] = $state([])
  let container: HTMLElement
  let track: HTMLElement
  let bar: HTMLElement

  $effect(() =>
    observeMiddle(sections, (index) => {
      current = index
    }),
  )

  // Follows the scroll position itself, so steps inside a tall scene move it too. Written straight to the elements:
  // scroll events fire every frame and must not go through reactive state.
  function showProgress() {
    const ratio = container.scrollTop / Math.max(container.scrollHeight - container.clientHeight, 1)
    bar.style.transform = `scaleX(${String(ratio)})`
    track.setAttribute('aria-valuenow', String(Math.round(ratio * 100)))
  }

  $effect(showProgress)
</script>

<div class="fixed inset-0">
  <h1 class="sr-only">{title}</h1>
  <p class="sr-only" aria-live="polite">{`Scène ${String(current + 1)} sur ${String(scenes.length)}`}</p>

  <header
    class="absolute inset-x-0 top-0 z-10 flex items-center gap-3 pt-[max(env(safe-area-inset-top),0.75rem)] pr-[max(env(safe-area-inset-right),1rem)] pl-[max(env(safe-area-inset-left),1rem)]"
  >
    <div
      bind:this={track}
      class="frame h-3 flex-1 overflow-hidden bg-card"
      role="progressbar"
      aria-label="Progression"
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div bind:this={bar} class="h-full origin-left bg-foreground" style:transform="scaleX(0)"></div>
    </div>
    <a
      href={resolve('/')}
      class="frame grid size-11 place-items-center bg-card shadow-hard"
      aria-label="Quitter la présentation"
    >
      <XIcon aria-hidden="true" />
    </a>
  </header>

  <main bind:this={container} onscroll={showProgress} class="h-dvh snap-y snap-mandatory overflow-y-auto">
    {#each scenes as item, index (item.id)}
      <section id={item.id} bind:this={sections[index]} class="snap-start">
        {@render scene(item)}
      </section>
    {/each}
  </main>
</div>
