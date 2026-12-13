<!-- A short circuit. Step 0: a normal loop, the bulb lit. Step 1: a wire bypasses the bulb; the current takes the
     shortcut, races and heats the wires. Step 2: the fuse melts and opens the loop. -->
<script lang="ts">
  import type { DiagramProps } from './types.ts'

  let { step, playing, label }: DiagramProps = $props()

  const PARTICLE_COUNT = 8
  const shorted = $derived(step === 1)
  const motion = $derived(['through-bulb', 'shortcut', 'stopped'][Math.min(step, 2)])
</script>

<svg viewBox="0 0 240 280" role="img" aria-label={label} class="w-full max-w-xs" data-step={step}>
  <!-- Heat on the wires while shorted. -->
  <path
    data-testid="heat"
    d="M40 60 V230 H200 V60 H170 V20 H70 V60 Z"
    fill="none"
    stroke-width="18"
    class="stroke-error transition-opacity duration-500 motion-reduce:transition-none"
    style:opacity={shorted ? 0.45 : 0}
  />
  <path d="M40 60 H200 V230 H40 V170 M40 120 V60" fill="none" stroke-width="6" class="stroke-foreground" />
  <!-- Fuse on the left wire: its thin link melts at step 2. -->
  <rect x="28" y="120" width="24" height="50" stroke-width="5" class="fill-card stroke-foreground" />
  <line
    data-testid="fuse-link"
    x1="40"
    y1="122"
    x2="40"
    y2="168"
    stroke-width="3"
    class="stroke-foreground transition-opacity duration-300 motion-reduce:transition-none"
    style:opacity={step >= 2 ? 0 : 1}
  />
  <!-- The bypass wire over the bulb. -->
  <path
    data-testid="bypass"
    d="M70 60 V20 H170 V60"
    fill="none"
    stroke-width="6"
    class="stroke-foreground transition-opacity duration-500 motion-reduce:transition-none"
    style:opacity={step >= 1 ? 1 : 0}
  />
  <g data-testid="current" data-motion={motion} style:animation-play-state={playing ? 'running' : 'paused'}>
    {#each Array.from({ length: PARTICLE_COUNT }, (_, index) => index) as index (index)}
      <circle
        r="5"
        stroke-width="2"
        class="fill-highlight stroke-foreground"
        style:animation-delay={`${String(-index / PARTICLE_COUNT)}s`}
      />
    {/each}
  </g>
  <circle
    data-testid="bulb"
    cx="120"
    cy="60"
    r="24"
    stroke-width="6"
    class={step === 0 ? 'fill-highlight stroke-foreground' : 'fill-card stroke-foreground'}
  />
  <rect x="88" y="212" width="64" height="36" stroke-width="6" class="fill-card stroke-foreground" />
  <rect x="152" y="222" width="8" height="16" class="fill-foreground" />
</svg>

<style>
  /* Each particle runs the loop of its motion; the delays (in fractions of a second) are scaled by the duration. */
  g[data-motion] circle {
    animation-iteration-count: infinite;
    animation-timing-function: linear;
    animation-play-state: inherit;
  }

  g[data-motion='through-bulb'] circle {
    animation-name: through-bulb;
    animation-duration: 5s;
  }

  g[data-motion='shortcut'] circle {
    animation-name: shortcut;
    animation-duration: 1s;
  }

  g[data-motion='stopped'] {
    opacity: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    g[data-motion] circle {
      animation-play-state: paused;
    }
  }

  /* Transform only. */
  @keyframes through-bulb {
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

  @keyframes shortcut {
    0% {
      transform: translate(200px, 230px);
    }
    20% {
      transform: translate(200px, 60px);
    }
    28% {
      transform: translate(170px, 60px);
    }
    36% {
      transform: translate(170px, 20px);
    }
    52% {
      transform: translate(70px, 20px);
    }
    60% {
      transform: translate(70px, 60px);
    }
    66% {
      transform: translate(40px, 60px);
    }
    86% {
      transform: translate(40px, 230px);
    }
    100% {
      transform: translate(200px, 230px);
    }
  }
</style>
