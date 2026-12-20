<!-- One loop, a thick wire and a thin one. Step 0: no current, both grey. Step 1: the current flows, the thin wire holds
     it back and glows. Step 2: the same current in the thick wire, which stays cold. -->
<script lang="ts">
  import type { DiagramProps } from './types.ts'

  let { step, playing, label }: DiagramProps = $props()

  const PARTICLE_COUNT = 10
  const LOOP_SECONDS = 5
  const flowing = $derived(step >= 1)
  const FADING = 'transition-opacity duration-700 motion-reduce:transition-none'
  const TEXT = `fill-foreground font-display text-[20px] font-extrabold ${FADING}`
</script>

<svg viewBox="0 0 240 280" role="img" aria-label={label} class="size-full" data-step={step}>
  <path d="M60 80 H40 V230 H200 V80 H180" fill="none" stroke-width="16" stroke-linejoin="round" class="stroke-metal" />
  <line x1="60" y1="80" x2="180" y2="80" stroke-width="5" class="stroke-metal" />
  <g data-testid="glow" class={FADING} style:opacity={flowing ? 1 : 0}>
    <line x1="60" y1="80" x2="180" y2="80" stroke-width="26" stroke-linecap="round" class="stroke-paper-orange/40" />
    <line x1="60" y1="80" x2="180" y2="80" stroke-width="7" class="stroke-paper-orange" />
  </g>
  <g
    data-testid="current"
    class={FADING}
    style:opacity={flowing ? 1 : 0}
    style:animation-play-state={playing && flowing ? 'running' : 'paused'}
  >
    {#each Array.from({ length: PARTICLE_COUNT }, (_, index) => index) as index (index)}
      <circle
        r="4.5"
        class="fill-sky-700"
        style:animation-duration={`${String(LOOP_SECONDS)}s`}
        style:animation-delay={`${String((-index * LOOP_SECONDS) / PARTICLE_COUNT)}s`}
      />
    {/each}
  </g>
  <rect x="84" y="208" width="72" height="44" stroke-width="6" class="fill-card stroke-foreground" />
  <text x="102" y="237" text-anchor="middle" class="fill-foreground font-display text-[22px] font-extrabold">−</text>
  <text x="138" y="237" text-anchor="middle" class="fill-foreground font-display text-[22px] font-extrabold">+</text>
  <text x="120" y="50" text-anchor="middle" class={TEXT}>{flowing ? 'fil fin : chaud' : 'fil fin'}</text>
  <text x="120" y="150" text-anchor="middle" class={TEXT}>{step >= 2 ? 'gros fil : froid' : 'gros fil'}</text>
</svg>

<style>
  circle {
    animation: round linear infinite;
    animation-play-state: inherit;
  }

  @media (prefers-reduced-motion: reduce) {
    circle {
      animation-play-state: paused;
    }
  }

  /* Out of the + end, up the right, along the thin wire, down the left, back in. Transform only; the shares of time
     follow the lengths, so the current keeps one speed. */
  @keyframes round {
    0% {
      transform: translate(200px, 230px);
    }
    24% {
      transform: translate(200px, 80px);
    }
    50% {
      transform: translate(40px, 80px);
    }
    74% {
      transform: translate(40px, 230px);
    }
    100% {
      transform: translate(200px, 230px);
    }
  }
</style>
