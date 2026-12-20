<svelte:options namespace="svg" />

<!-- The current: round pearls evenly spread along a path, moving its way. One dashed line rather than one element per
     pearl. `beads`: how many fit, so that they meet seamlessly where a loop closes. `seconds`: time for a pearl to reach
     the place of the next one. -->
<script lang="ts">
  import type { SVGAttributes } from 'svelte/elements'

  type Props = SVGAttributes<SVGPathElement> & { d: string; beads: number; moving: boolean; seconds?: number }

  let { d, beads, moving, seconds = 0.25, class: className, ...rest }: Props = $props()

  const GAP = 34 // between two pearls, in the path's declared length; repeated in the keyframes
</script>

<!-- ponytail: the dash offset repaints the drawing at each frame, cheap without filters; move it to a layer of its own if
     a mid-range phone drops frames. -->
<path
  {d}
  pathLength={beads * GAP}
  fill="none"
  stroke-width="9"
  stroke-linecap="round"
  stroke-dasharray={`0.1 ${String(GAP - 0.1)}`}
  class={['pearls transition-opacity duration-300 motion-reduce:transition-none', className ?? 'stroke-light']}
  style:animation-duration={`${String(seconds)}s`}
  style:animation-play-state={moving ? 'running' : 'paused'}
  {...rest}
/>

<style>
  .pearls {
    animation: advance linear infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    .pearls {
      animation: none;
    }
  }

  @keyframes advance {
    to {
      stroke-dashoffset: -34;
    }
  }
</style>
