<svelte:options namespace="svg" />

<!-- A wide upright pipe with drops going down it. `shows` tells which of its drops are there. -->
<script lang="ts" module>
  export const DROP_COUNT = 12
</script>

<script lang="ts">
  let { shows, playing }: { shows: (index: number) => boolean; playing: boolean } = $props()

  const id = $props.id()
  const FALL_SECONDS = 6
</script>

<!-- The drawing may be shown in a wider or taller box: nothing is to fall past the pipe. -->
<clipPath id={`${id}-pipe`}><rect y="3" width="400" height="434" /></clipPath>
<g clip-path={`url(#${id}-pipe)`} data-testid="drops" style:animation-play-state={playing ? 'running' : 'paused'}>
  {#each Array.from({ length: DROP_COUNT }, (_, index) => index) as index (index)}
    <circle
      data-testid="drop"
      cx={[200, 164, 236][index % 3]}
      cy="-20"
      r="13"
      class="fill-light transition-opacity duration-300 motion-reduce:transition-none"
      style:opacity={shows(index) ? 1 : 0}
      style:animation-duration={`${String(FALL_SECONDS)}s`}
      style:animation-delay={`${String((-index * FALL_SECONDS) / DROP_COUNT)}s`}
    />
  {/each}
</g>
<path d="M120,12 V428 M280,12 V428" stroke-width="18" stroke-linecap="round" class="stroke-foreground" />

<style>
  circle {
    animation: fall linear infinite;
    animation-play-state: inherit;
  }

  @media (prefers-reduced-motion: reduce) {
    circle {
      animation-play-state: paused;
    }
  }

  /* Top to bottom of the pipe. Transform only. */
  @keyframes fall {
    to {
      transform: translateY(480px);
    }
  }
</style>
