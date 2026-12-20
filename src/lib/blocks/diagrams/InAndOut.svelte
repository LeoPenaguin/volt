<!-- A bulb on its wire, electrons going through. Step 0: those that come in. Step 1: those that come out. Step 2: both
     counted, the same number. -->
<script lang="ts">
  import type { DiagramProps } from './types.ts'

  let { step, playing, label }: DiagramProps = $props()

  const id = $props.id()
  const DOT_COUNT = 10 // along the whole wire, half of them on each side of the bulb
  const FALL_SECONDS = 5 // time to go down the whole wire
  const SIDES = [
    { name: 'in', y: 0, from: 0 },
    { name: 'out', y: 140, from: 1 },
  ]
  const COUNTS = [
    { text: '5 entrent', y: 46 },
    { text: '5 sortent', y: 246 },
  ]
</script>

<svg viewBox="0 0 240 280" role="img" aria-label={label} class="size-full" data-step={step}>
  <path d="M106 0 V280 M134 0 V280" stroke-width="5" class="stroke-foreground" />
  {#each SIDES as side (side.name)}
    <clipPath id={`${id}-${side.name}`}><rect x="106" y={side.y} width="28" height="140" /></clipPath>
    <g
      clip-path={`url(#${id}-${side.name})`}
      data-testid={side.name}
      class="transition-opacity duration-300 motion-reduce:transition-none"
      style:opacity={step >= side.from ? 1 : 0}
      style:animation-play-state={playing ? 'running' : 'paused'}
    >
      {#each Array.from({ length: DOT_COUNT }, (_, index) => index) as index (index)}
        <circle
          cx="120"
          cy="0"
          r="8"
          class="fill-sky-500"
          style:animation-duration={`${String(FALL_SECONDS)}s`}
          style:animation-delay={`${String((-index * FALL_SECONDS) / DOT_COUNT)}s`}
        />
      {/each}
    </g>
  {/each}
  <circle cx="120" cy="140" r="46" stroke-width="6" class="fill-card stroke-foreground" />
  <path
    d="M98 152 L109 124 L120 152 L131 124 L142 152"
    fill="none"
    stroke-width="5"
    stroke-linejoin="round"
    class="stroke-highlight"
  />
  {#each COUNTS as { text, y } (text)}
    <text
      x="148"
      {y}
      data-testid="count"
      class="fill-foreground font-display text-[21px] font-extrabold transition-opacity duration-300 motion-reduce:transition-none"
      style:opacity={step >= 2 ? 1 : 0}
    >
      {text}
    </text>
  {/each}
</svg>

<style>
  circle[r='8'] {
    animation: fall linear infinite;
    animation-play-state: inherit;
  }

  @media (prefers-reduced-motion: reduce) {
    circle[r='8'] {
      animation-play-state: paused;
    }
  }

  /* Top to bottom of the wire. Transform only. */
  @keyframes fall {
    to {
      transform: translateY(280px);
    }
  }
</style>
