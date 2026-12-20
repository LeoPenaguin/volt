<!-- A box and a hairdryer over a year, as two taps filling two buckets: a trickle that never stops, a strong jet now and
     then. Step 0: both start empty. Step 1: six months, half full. Step 2: a year, the same level. -->
<script lang="ts">
  import type { DiagramProps } from './types.ts'

  let { step, playing, label }: DiagramProps = $props()

  const FILL = [0.04, 0.5, 1] // share of the buckets filled at each step
  const TIMES = ['', '6 mois', '1 an']
  const TAPS = [
    { name: 'box', x: 58, width: 5 },
    { name: 'sèche-cheveux', x: 182, width: 26 },
  ]
</script>

<svg viewBox="0 0 240 280" role="img" aria-label={label} class="size-full" data-step={step}>
  {#each TAPS as tap, index (tap.name)}
    <rect x={tap.x - 20} y="8" width="40" height="22" class="fill-foreground" />
    <rect x={tap.x - tap.width / 2 - 4} y="28" width={tap.width + 8} height="12" class="fill-foreground" />
    <rect
      data-testid={index === 0 ? 'trickle' : 'jet'}
      x={tap.x - tap.width / 2}
      y="40"
      width={tap.width}
      height="206"
      class="fill-sky-400"
      style:animation-play-state={playing ? 'running' : 'paused'}
    />
    <!-- The water rises from the bottom, scaled from there. -->
    <rect
      data-testid="water"
      x={tap.x - 44}
      y="154"
      width="88"
      height="94"
      class="origin-bottom fill-sky-400 transition-transform duration-700 transform-fill motion-reduce:transition-none"
      style:transform={`scaleY(${String(FILL[Math.min(step, 2)])})`}
    />
    <path
      d={`M${String(tap.x - 46)} 140 V250 H${String(tap.x + 46)} V140`}
      fill="none"
      stroke-width="6"
      class="stroke-foreground"
    />
    <text x={tap.x} y="274" text-anchor="middle" class="fill-foreground font-display text-[17px] font-extrabold">
      {tap.name}
    </text>
  {/each}
  <text
    x="116"
    y="94"
    text-anchor="middle"
    data-testid="time"
    class="fill-foreground font-display text-[26px] font-extrabold"
  >
    {TIMES[Math.min(step, 2)]}
  </text>
</svg>

<style>
  /* Seven minutes a day: the jet only comes now and then. Opacity only. */
  rect[data-testid='jet'] {
    animation: now-and-then 3s linear infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    rect[data-testid='jet'] {
      animation: none;
    }
  }

  @keyframes now-and-then {
    0%,
    25% {
      opacity: 1;
    }
    32%,
    93% {
      opacity: 0;
    }
  }
</style>
