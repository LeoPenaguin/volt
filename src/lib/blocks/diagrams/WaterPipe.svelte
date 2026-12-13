<!-- The water analogy: a closed pipe loop with a pump. Step 0 empty, step 1 full of still water, step 2 water flowing. -->
<script lang="ts">
  import type { DiagramProps } from './types.ts'

  let { step, playing, label }: DiagramProps = $props()

  const PARTICLE_COUNT = 8
  const LOOP_SECONDS = 6 // time for a drop to go once round the loop
</script>

<svg viewBox="0 0 240 240" role="img" aria-label={label} class="w-full max-w-xs" data-step={step}>
  <rect x="40" y="40" width="160" height="160" rx="12" fill="none" stroke-width="32" class="stroke-foreground" />
  <rect x="40" y="40" width="160" height="160" rx="12" fill="none" stroke-width="20" class="stroke-background" />
  <rect
    data-testid="water"
    x="40"
    y="40"
    width="160"
    height="160"
    rx="12"
    fill="none"
    stroke-width="20"
    class="stroke-sky-400 transition-opacity duration-500 motion-reduce:transition-none"
    style:opacity={step >= 1 ? 1 : 0}
  />
  <g
    data-testid="flow"
    class="transition-opacity duration-500 motion-reduce:transition-none"
    style:opacity={step >= 2 ? 1 : 0}
    style:animation-play-state={playing && step >= 2 ? 'running' : 'paused'}
  >
    {#each Array.from({ length: PARTICLE_COUNT }, (_, index) => index) as index (index)}
      <circle
        r="4"
        class="fill-background"
        style:animation-duration={`${String(LOOP_SECONDS)}s`}
        style:animation-delay={`${String((-index * LOOP_SECONDS) / PARTICLE_COUNT)}s`}
      />
    {/each}
  </g>
  <circle cx="40" cy="120" r="26" stroke-width="6" class="fill-background stroke-foreground" />
  <path d="M40 104 L52 128 L28 128 Z" class="fill-foreground" />
</svg>

<style>
  circle[r='4'] {
    animation: flow linear infinite;
    animation-play-state: inherit;
  }

  /* Reduced motion: drops stay still, spread round the loop by their negative delays. */
  @media (prefers-reduced-motion: reduce) {
    circle[r='4'] {
      animation-play-state: paused;
    }
  }

  /* Up the left side, where the pump pushes, then clockwise. Transform only: no geometry attribute animates. */
  @keyframes flow {
    0% {
      transform: translate(40px, 200px);
    }
    25% {
      transform: translate(40px, 40px);
    }
    50% {
      transform: translate(200px, 40px);
    }
    75% {
      transform: translate(200px, 200px);
    }
    100% {
      transform: translate(40px, 200px);
    }
  }
</style>
