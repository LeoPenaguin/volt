<!-- A pipe with a line across it, to count what passes each second. Step 0: no drops yet. Step 1: a few drops, a small
     current. Step 2: many drops, a strong current. -->
<script lang="ts">
  import type { DiagramProps } from './types.ts'

  let { step, playing, label }: DiagramProps = $props()

  const DROP_COUNT = 12
  const FEW = 3 // drops shown at step 1, out of DROP_COUNT
  const FALL_SECONDS = 3 // time for a drop to go down the pipe
</script>

<svg viewBox="0 0 240 280" role="img" aria-label={label} class="w-full max-w-xs" data-step={step}>
  <rect x="80" y="10" width="80" height="260" stroke-width="6" class="fill-sky-100 stroke-foreground" />
  <clipPath id="flow-rate-pipe"><rect x="83" y="13" width="74" height="254" /></clipPath>
  <g clip-path="url(#flow-rate-pipe)" style:animation-play-state={playing ? 'running' : 'paused'} data-testid="drops">
    {#each Array.from({ length: DROP_COUNT }, (_, index) => index) as index (index)}
      <circle
        data-testid="drop"
        cx={index % 2 === 0 ? 105 : 135}
        cy="0"
        r="8"
        class="fill-sky-500 stroke-foreground transition-opacity duration-300 motion-reduce:transition-none"
        stroke-width="2"
        style:opacity={(step === 1 && index % (DROP_COUNT / FEW) === 0) || step === 2 ? 1 : 0}
        style:animation-duration={`${String(FALL_SECONDS)}s`}
        style:animation-delay={`${String((-index * FALL_SECONDS) / DROP_COUNT)}s`}
      />
    {/each}
  </g>
  <line x1="56" y1="140" x2="184" y2="140" stroke-width="6" stroke-dasharray="10 6" class="stroke-foreground" />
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

  /* Top to bottom of the pipe. Transform only. */
  @keyframes fall {
    from {
      transform: translateY(0);
    }
    to {
      transform: translateY(280px);
    }
  }
</style>
