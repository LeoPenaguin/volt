<!-- A pipe that narrows in its middle. Step 0: wide open, plenty of drops. Step 1: narrowed, far fewer drops get through
     at the same push. -->
<script lang="ts">
  import type { DiagramProps } from './types.ts'

  let { step, playing, label }: DiagramProps = $props()

  const DROP_COUNT = 12
  const THROUGH_NARROWING = 4 // drops still shown at step 1, out of DROP_COUNT
  const FALL_SECONDS = 3
  const narrowed = $derived(step >= 1)
</script>

<svg viewBox="0 0 240 280" role="img" aria-label={label} class="w-full max-w-xs" data-step={step}>
  <rect x="70" y="10" width="100" height="260" stroke-width="6" class="fill-sky-100 stroke-foreground" />
  <clipPath id="narrowing-pipe"><rect x="73" y="13" width="94" height="254" /></clipPath>
  <g clip-path="url(#narrowing-pipe)" data-testid="drops" style:animation-play-state={playing ? 'running' : 'paused'}>
    {#each Array.from({ length: DROP_COUNT }, (_, index) => index) as index (index)}
      <circle
        data-testid="drop"
        cx={[120, 100, 140][index % 3]}
        cy="0"
        r="7"
        stroke-width="2"
        class="fill-sky-500 stroke-foreground transition-opacity duration-300 motion-reduce:transition-none"
        style:opacity={!narrowed || index % (DROP_COUNT / THROUGH_NARROWING) === 0 ? 1 : 0}
        style:animation-duration={`${String(FALL_SECONDS)}s`}
        style:animation-delay={`${String((-index * FALL_SECONDS) / DROP_COUNT)}s`}
      />
    {/each}
  </g>
  <!-- The narrowing: two blocks pushed in from the walls. The drops still shown at step 1 run down the middle gap. -->
  {#each [{ x: 73, origin: 'origin-left' }, { x: 131, origin: 'origin-right' }] as wall (wall.x)}
    <rect
      data-testid="narrowing"
      x={wall.x}
      y="110"
      width="36"
      height="60"
      stroke-width="4"
      class={`${wall.origin} fill-foreground stroke-foreground transition-transform duration-500 transform-fill motion-reduce:transition-none`}
      style:transform={narrowed ? 'none' : 'scaleX(0)'}
    />
  {/each}
</svg>

<style>
  circle[data-testid='drop'] {
    animation: fall linear infinite;
    animation-play-state: inherit;
  }

  @media (prefers-reduced-motion: reduce) {
    circle[data-testid='drop'] {
      animation-play-state: paused;
    }
  }

  @keyframes fall {
    from {
      transform: translateY(0);
    }
    to {
      transform: translateY(280px);
    }
  }
</style>
