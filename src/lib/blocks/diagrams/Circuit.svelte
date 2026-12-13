<!-- A battery, a bulb and two wires. Step 0: one wire still apart, nothing happens. Step 1: the loop is closed, the bulb
     lights up and the current goes round. Step 2: a switch opens the loop, everything stops. -->
<script lang="ts">
  import type { DiagramProps } from './types.ts'

  let { step, playing, label }: DiagramProps = $props()

  const PARTICLE_COUNT = 8
  const LOOP_SECONDS = 5 // time for the current to go once round the loop
  const flowing = $derived(step === 1)
</script>

<svg viewBox="0 0 240 280" role="img" aria-label={label} class="w-full max-w-xs" data-step={step}>
  <circle
    data-testid="glow"
    cx="120"
    cy="60"
    r="44"
    class="fill-highlight transition-opacity duration-500 motion-reduce:transition-none"
    style:opacity={flowing ? 0.6 : 0}
  />
  <!-- Wires: top and bottom, then the right one with its switch, then the left one, apart at step 0. -->
  <path
    d="M40 60 H200 M40 230 H200 M200 60 V120 M200 170 V230"
    fill="none"
    stroke-width="6"
    class="stroke-foreground"
  />
  <line
    data-testid="switch"
    x1="200"
    y1="170"
    x2="200"
    y2="120"
    stroke-width="6"
    stroke-linecap="round"
    class="origin-[200px_170px] stroke-foreground transition-transform duration-500 motion-reduce:transition-none"
    style:transform={step >= 2 ? 'rotate(-35deg)' : 'none'}
  />
  <circle cx="200" cy="170" r="6" class="fill-foreground" />
  <line
    data-testid="loose-wire"
    x1="40"
    y1="60"
    x2="40"
    y2="230"
    stroke-width="6"
    class="stroke-foreground transition-transform duration-500 motion-reduce:transition-none"
    style:transform={step === 0 ? 'translateX(-18px)' : 'none'}
  />
  <g
    data-testid="flow"
    class="transition-opacity duration-300 motion-reduce:transition-none"
    style:opacity={flowing ? 1 : 0}
    style:animation-play-state={playing && flowing ? 'running' : 'paused'}
  >
    {#each Array.from({ length: PARTICLE_COUNT }, (_, index) => index) as index (index)}
      <circle
        r="5"
        class="fill-highlight stroke-foreground"
        stroke-width="2"
        style:animation-duration={`${String(LOOP_SECONDS)}s`}
        style:animation-delay={`${String((-index * LOOP_SECONDS) / PARTICLE_COUNT)}s`}
      />
    {/each}
  </g>
  <!-- Bulb on the top wire, lit at step 1; its glow sits under the wires. -->
  <circle
    data-testid="bulb"
    cx="120"
    cy="60"
    r="26"
    stroke-width="6"
    class={flowing ? 'fill-highlight stroke-foreground' : 'fill-card stroke-foreground'}
  />
  <path d="M108 66 L114 52 L120 66 L126 52 L132 66" fill="none" stroke-width="3" class="stroke-foreground" />
  <!-- Battery on the bottom wire. -->
  <rect x="88" y="212" width="64" height="36" stroke-width="6" class="fill-card stroke-foreground" />
  <rect x="152" y="222" width="8" height="16" class="fill-foreground" />
  <text
    x="104"
    y="231"
    text-anchor="middle"
    dominant-baseline="central"
    class="fill-foreground font-display text-[20px] font-extrabold"
  >
    −
  </text>
  <text
    x="136"
    y="231"
    text-anchor="middle"
    dominant-baseline="central"
    class="fill-foreground font-display text-[20px] font-extrabold"
  >
    +
  </text>
</svg>

<style>
  circle[r='5'] {
    animation: current linear infinite;
    animation-play-state: inherit;
  }

  /* Reduced motion: the current stays still, spread round the loop by the negative delays. */
  @media (prefers-reduced-motion: reduce) {
    circle[r='5'] {
      animation-play-state: paused;
    }
  }

  /* Out of the + end, up the right wire, through the bulb, down the left wire, back in. Transform only. */
  @keyframes current {
    0% {
      transform: translate(200px, 230px);
    }
    25% {
      transform: translate(200px, 60px);
    }
    50% {
      transform: translate(40px, 60px);
    }
    75% {
      transform: translate(40px, 230px);
    }
    100% {
      transform: translate(200px, 230px);
    }
  }
</style>
