<!-- A wire with charges moving along it. Step 0: always the same way (direct current). Step 1: back and forth
     (alternating current). -->
<script lang="ts">
  import type { DiagramProps } from './types.ts'

  let { step, playing, label }: DiagramProps = $props()

  const CHARGE_COUNT = 7
  const GAP = 40 // px between charges along the wire
  const alternating = $derived(step >= 1)
</script>

<svg viewBox="0 0 240 280" role="img" aria-label={label} class="w-full max-w-xs" data-step={step}>
  <rect x="100" y="0" width="40" height="280" stroke-width="6" class="fill-card stroke-foreground" />
  <clipPath id="direction-wire"><rect x="103" y="3" width="34" height="274" /></clipPath>
  <g clip-path="url(#direction-wire)">
    <g
      data-testid="charges"
      data-motion={alternating ? 'back-and-forth' : 'one-way'}
      style:animation-play-state={playing ? 'running' : 'paused'}
    >
      {#each Array.from({ length: CHARGE_COUNT + 1 }, (_, index) => index) as index (index)}
        <circle cx="120" cy={index * GAP} r="9" stroke-width="3" class="fill-highlight stroke-foreground" />
      {/each}
    </g>
  </g>
  <!-- Arrows: one way down, or both ways. -->
  <path d="M40 110 V170 M28 156 L40 172 L52 156" fill="none" stroke-width="6" class="stroke-foreground" />
  <path
    data-testid="back-arrow"
    d="M200 170 V110 M188 124 L200 108 L212 124"
    fill="none"
    stroke-width="6"
    class="stroke-foreground transition-opacity duration-500 motion-reduce:transition-none"
    style:opacity={alternating ? 1 : 0}
  />
</svg>

<style>
  g[data-motion='one-way'] {
    animation: one-way 1.2s linear infinite;
  }

  g[data-motion='back-and-forth'] {
    animation: back-and-forth 0.6s ease-in-out infinite alternate;
  }

  @media (prefers-reduced-motion: reduce) {
    g[data-motion] {
      animation-play-state: paused !important;
    }
  }

  /* One gap per loop, so the charges seem to flow on for ever. Transform only. */
  @keyframes one-way {
    from {
      transform: translateY(-40px);
    }
    to {
      transform: translateY(0);
    }
  }

  @keyframes back-and-forth {
    from {
      transform: translateY(-30px);
    }
    to {
      transform: translateY(10px);
    }
  }
</style>
