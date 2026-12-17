<!-- Full-screen presentation: scenes one under the other, snapped scroll, thin progress bar and an exit link.
     Knows nothing about blocks: the caller renders each scene through the `scene` snippet.
     With `next`, the last scene names the next notion at its bottom, and scrolling one screen further opens it. -->
<script lang="ts" generics="TScene extends { id: string }">
  import XIcon from '@lucide/svelte/icons/x'
  import type { Snippet } from 'svelte'
  import ArrowUpIcon from '@lucide/svelte/icons/arrow-up'
  import { goto } from '$app/navigation'
  import { resolve } from '$app/paths'
  import { observeMiddle } from '#lib/observeMiddle.ts'

  type Next = { title: string; slug: string }
  type Props = { title: string; scenes: TScene[]; scene: Snippet<[TScene]>; next?: Next }

  let { title, scenes, scene, next }: Props = $props()
  let current = $state(0)
  const sections: (HTMLElement | null)[] = $state([])
  let container: HTMLElement
  let track: HTMLElement
  let bar: HTMLElement
  let nextLink: HTMLElement | undefined = $state()

  // The slot after the scenes is the screen that opens the next notion.
  $effect(() =>
    observeMiddle(sections, (index) => {
      if (next && index === scenes.length) void goto(resolve('/notion/[slug]', { slug: next.slug }))
      else current = index
    }),
  )

  // Follows the scroll position itself, so steps inside a tall scene move it too. Written straight to the elements:
  // scroll events fire every frame and must not go through reactive state.
  function showProgress() {
    // Full at the last scene: the line naming the next notion and the screen that opens it do not count.
    const end = nextLink ? nextLink.offsetHeight + container.clientHeight : 0
    const ratio = Math.min(container.scrollTop / Math.max(container.scrollHeight - container.clientHeight - end, 1), 1)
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
      <!-- Snapped by its bottom when the next notion follows, so the line naming it stays on screen.
           A scene with snap points of its own (diagram steps) is not one itself: WebKit lets a snap area taller than
           the screen stop anywhere inside it, between the steps. -->
      {@const last = next && index === scenes.length - 1}
      <section
        id={item.id}
        bind:this={sections[index]}
        class="has-[.snap-start]:snap-align-none"
        class:snap-start={!last}
        class:snap-end={last}
      >
        {@render scene(item)}
        {#if last}
          <a
            bind:this={nextLink}
            href={resolve('/notion/[slug]', { slug: next.slug })}
            class="flex items-center justify-center gap-2 px-6 pt-4 pb-[max(env(safe-area-inset-bottom),1.5rem)] font-display text-lg font-bold"
          >
            <ArrowUpIcon aria-hidden="true" />
            {`Cours suivant : ${next.title}`}
          </a>
        {/if}
      </section>
    {/each}
    {#if next}
      <section bind:this={sections[scenes.length]} class="grid h-dvh snap-start place-items-center" aria-hidden="true">
        <p class="font-display text-4xl font-extrabold">{next.title}</p>
      </section>
    {/if}
  </main>
</div>
