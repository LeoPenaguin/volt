<!-- Only a difference of height pushes. Step 0: two tanks side by side at the same height, nothing flows. Step 1: one
     goes up, the water runs to the other. Step 2: a bird with both feet on the same wire, no difference between them. -->
<script lang="ts">
  import type { DiagramProps } from './types.ts'

  let { step, playing, label }: DiagramProps = $props()

  const DROP_COUNT = 5
  const RUN_SECONDS = 2 // time for a drop to go from one tank to the other
  const RISE = 100 // px the left tank goes up
  const high = $derived(step >= 1)
  const bird = $derived(step >= 2)
</script>

{#snippet tank(x: number)}
  <rect {x} y="160" width="80" height="62" stroke-width="6" class="fill-card stroke-foreground" />
  <rect x={x + 3} y="180" width="74" height="39" class="fill-sky-300" />
{/snippet}

<svg viewBox="0 0 240 280" role="img" aria-label={label} class="size-full" data-step={step}>
  <g
    data-testid="tanks"
    class="transition-opacity duration-500 motion-reduce:transition-none"
    style:opacity={bird ? 0 : 1}
  >
    <!-- The pipe under the raised tank: scaled from its bottom, so it always meets the tank. -->
    <rect
      data-testid="pipe"
      x="46"
      y="122"
      width="18"
      height="110"
      stroke-width="4"
      class="origin-bottom fill-sky-300 stroke-foreground transition-transform duration-700 transform-fill motion-reduce:transition-none"
      style:transform={high ? 'none' : `scaleY(${String(1 - RISE / 110)})`}
    />
    <rect x="176" y="220" width="18" height="14" stroke-width="4" class="fill-sky-300 stroke-foreground" />
    <rect x="46" y="230" width="148" height="18" stroke-width="4" class="fill-sky-300 stroke-foreground" />
    <g
      data-testid="flow"
      class="transition-opacity duration-300 motion-reduce:transition-none"
      style:opacity={step === 1 ? 1 : 0}
      style:animation-play-state={playing && step === 1 ? 'running' : 'paused'}
    >
      {#each Array.from({ length: DROP_COUNT }, (_, index) => index) as index (index)}
        <circle
          cx="55"
          cy="239"
          r="5"
          class="fill-sky-700"
          style:animation-duration={`${String(RUN_SECONDS)}s`}
          style:animation-delay={`${String((-index * RUN_SECONDS) / DROP_COUNT)}s`}
        />
      {/each}
    </g>
    <g
      data-testid="raised"
      class="transition-transform duration-700 motion-reduce:transition-none"
      style:transform={high ? `translateY(${String(-RISE)}px)` : 'none'}
    >
      {@render tank(15)}
    </g>
    {@render tank(145)}
    <line x1="5" y1="262" x2="235" y2="262" stroke-width="6" class="stroke-foreground" />
  </g>
  <g
    data-testid="bird"
    class="transition-opacity duration-500 motion-reduce:transition-none"
    style:opacity={bird ? 1 : 0}
  >
    <path d="M0 190 Q120 206 240 190" fill="none" stroke-width="6" class="stroke-foreground" />
    <path d="M110 160 V196 M130 160 V196" stroke-width="4" class="stroke-foreground" />
    <path d="M84 128 L38 150 L80 152 Z" class="fill-foreground" />
    <ellipse cx="118" cy="132" rx="46" ry="33" class="fill-foreground" />
    <circle cx="158" cy="100" r="22" class="fill-foreground" />
    <path d="M178 94 L202 102 L178 108 Z" class="fill-headline" />
    <circle cx="164" cy="95" r="4" class="fill-background" />
    <path d="M90 126 Q112 158 138 130" fill="none" stroke-width="4" class="stroke-background" />
  </g>
</svg>

<style>
  circle[r='5'] {
    animation: run linear infinite;
    animation-play-state: inherit;
  }

  @media (prefers-reduced-motion: reduce) {
    circle[r='5'] {
      animation-play-state: paused;
    }
  }

  /* From under one tank to under the other. Transform only. */
  @keyframes run {
    to {
      transform: translateX(130px);
    }
  }
</style>
