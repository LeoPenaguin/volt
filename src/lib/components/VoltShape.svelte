<!-- Volt's signature shape (src/lib/voltShape.ts), decorative: what it holds is said next to it in words. Sized by
     `class`, coloured by `fill` (a fill-* class). In its middle, `text` (a course's number, « ? ») or `children`
     (the heart of the calls for donations). `rise`: the first time it comes on screen, it grows from level halves to
     its step, once; still under reduced motion. -->
<script lang="ts">
  import { untrack, type Snippet } from 'svelte'
  import { cubicInOut } from 'svelte/easing'
  import { prefersReducedMotion } from 'svelte/motion'
  import type { ClassValue } from 'svelte/elements'
  import { offsetPath, SHAPE_STEP, VOLT_SHAPE } from '#lib/voltShape.ts'

  type Props = { class?: ClassValue; fill: string; text?: string; rise?: boolean; children?: Snippet }

  let { class: className, fill, text, rise = false, children }: Props = $props()

  const RISE_MS = 500
  // Read once: the shape rises on its first showing or never.
  const rising = untrack(() => rise && !prefersReducedMotion.current)

  let path: SVGPathElement

  // The attribute itself, frame by frame: Safari does not animate `d` in CSS. One small path, so an exception to
  // animating transform and opacity only (measured on iPhone).
  function grow(svg: SVGSVGElement) {
    let pending = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const frame = (now: number) => {
        const progress = Math.min((now - start) / RISE_MS, 1)
        path.setAttribute('d', offsetPath(SHAPE_STEP * cubicInOut(progress)))
        if (progress < 1) pending = requestAnimationFrame(frame)
      }
      pending = requestAnimationFrame(frame)
    })
    observer.observe(svg)
    // Removed while it rises (a course closed at once): the frame waiting would find no path.
    return () => {
      observer.disconnect()
      cancelAnimationFrame(pending)
    }
  }
</script>

<span aria-hidden="true" class={['relative grid aspect-square shrink-0 place-items-center', className]}>
  <svg viewBox="0 0 100 100" class="absolute inset-0 size-full" {@attach rising && grow}>
    <path bind:this={path} d={rising ? offsetPath(0) : VOLT_SHAPE} class={fill} />
    {#if text}
      <text x="50" y="64.4" text-anchor="middle" class="fill-background font-display text-[41px] font-bold">
        {text}
      </text>
    {/if}
  </svg>
  {@render children?.()}
</span>
