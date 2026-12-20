<!-- A poster: a large title in a few lines, with smaller ones in pills in between, a cut-out photo, and its text on a
     card. It plays its entrance each time it comes on screen. -->
<script lang="ts">
  import type { PosterImage, PosterLine, SideNoteContent } from '#lib/content/schema.ts'
  import Collage from './Collage.svelte'
  import RichText from './inline/RichText.svelte'
  import Screen from './Screen.svelte'
  import SideNote from './SideNote.svelte'

  type Props = { lines: PosterLine[]; text?: string; image?: PosterImage; note?: SideNoteContent; home?: string }

  let { lines, text, image, note, home }: Props = $props()
  let on = $state(false)

  function watch(element: HTMLElement) {
    const observer = new IntersectionObserver((entries) => {
      on = entries.some(({ isIntersecting }) => isIntersecting)
    })
    observer.observe(element)
    return () => {
      observer.disconnect()
    }
  }
</script>

<Screen {home} full={image !== undefined}>
  <p {@attach watch} class="flex flex-col items-start" class:on>
    {#each lines as line, index (index)}
      <span
        class={[
          'line font-display font-bold',
          line.strip
            ? 'my-2 rounded-3xl bg-foreground px-4 py-1.5 text-[calc(var(--text-xl)*var(--fit,1))] leading-tight text-background'
            : 'text-[calc(2.5rem*var(--fit,1))] leading-[1.1] text-balance',
        ]}
        style:animation-delay={`${String(index * 70)}ms`}
      >
        {line.text}
      </span>
    {/each}
  </p>
  {#if image}
    <Collage {image} {on} />
  {/if}
  {#if text}
    <p class="frame bg-card px-5.5 py-5 text-[calc(1.1875rem*var(--fit,1))] leading-[1.4]"><RichText {text} /></p>
  {/if}
  {#if note}
    <SideNote {...note} />
  {/if}
</Screen>

<style>
  .on .line {
    animation: slide 380ms ease-in-out backwards;
  }

  /* Only moves, never hides: the text can be read from the first frame. */
  @keyframes slide {
    from {
      transform: translateX(-1rem);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .on .line {
      animation: none;
    }
  }
</style>
