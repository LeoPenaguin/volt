<!-- A poster: a title whose every line fills the width of the screen, whatever its length, with typed strips in between,
     and a cut-out photo. It plays its entrance each time it comes on screen. -->
<script lang="ts">
  import { estimatedWidth, fillWidth } from '#lib/fillWidth.ts'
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
  <p {@attach watch} class="lines flex flex-col items-start" class:on>
    {#each lines as line, index (index)}
      {#if line.strip}
        <span
          class="line my-[0.35em] -rotate-2 bg-foreground px-3 pt-1.5 pb-1 font-typewriter text-[calc(var(--text-xl)*var(--fit,1))] leading-tight text-background"
          style:animation-delay={`${String(index * 70)}ms`}
        >
          {line.text}
        </span>
      {:else}
        <span
          {@attach fillWidth}
          class="line wide font-display text-headline font-extrabold whitespace-nowrap uppercase"
          style:--wide={estimatedWidth(line.text)}
          style:animation-delay={`${String(index * 70)}ms`}
        >
          {line.text}
        </span>
      {/if}
    {/each}
  </p>
  {#if image}
    <Collage {image} {on} />
  {/if}
  {#if text}
    <p class="text-[calc(var(--text-xl)*var(--fit,1))] leading-snug font-medium"><RichText {text} /></p>
  {/if}
  {#if note}
    <SideNote {...note} />
  {/if}
</Screen>

<style>
  .lines {
    container-type: inline-size;
  }

  /* Capped, or a short word would take the whole screen. */
  .wide {
    font-size: calc(min(var(--wide) * 1cqi, 19dvh) * var(--fit, 1));
    line-height: 1.12; /* room for the accents of capitals */
  }

  .on .line {
    animation: slide 380ms cubic-bezier(0.2, 1.2, 0.4, 1) backwards;
  }

  /* Only moves, never hides: the text can be read from the first frame. */
  @keyframes slide {
    from {
      transform: translateX(-12%);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .on .line {
      animation: none;
    }
  }
</style>
