<!-- A box and a hairdryer over a year, pouring into two tanks: a trickle that never stops, a strong jet now and then.
     Step 0: both start empty. Step 1: six months, half full. Step 2: a year, the same level. -->
<script lang="ts">
  import type { DiagramProps } from './types.ts'

  let { step, playing, label }: DiagramProps = $props()

  const id = $props.id()
  const FULL = 150 // px the water rises in a year
  const YEAR = 300 // px of the calendar
  const MONTHS = 'JFMAMJJASOND'.split('')
  const time = $derived(Math.min(step, 2))
  const POURS = [
    { name: 'box', word: 'sans arrêt', x: 90, testid: 'trickle', width: 5 },
    { name: 'sèche-cheveux', word: '7 min par jour', x: 310, testid: 'jet', width: 22 },
  ]
  const GLIDE = 'transition-transform duration-1000 ease-in-out motion-reduce:transition-none'
</script>

<svg viewBox="0 0 400 440" role="img" aria-label={label} class="size-full" data-step={step} fill="none">
  <!-- The year going by. -->
  <path d="M50,24 H350" stroke-width="10" stroke-linecap="round" opacity="0.35" class="stroke-foreground" />
  <circle
    data-testid="time"
    cx="50"
    cy="24"
    r="12"
    class={`fill-light ${GLIDE}`}
    style:transform={`translateX(${String((YEAR * time) / 2)}px)`}
  />
  <g text-anchor="middle" class="fill-foreground font-display text-[15px] font-bold">
    {#each MONTHS as month, index (index)}
      <text x={50 + (index * YEAR) / (MONTHS.length - 1)} y="56">{month}</text>
    {/each}
  </g>
  {#each POURS as { name, word, x, testid, width } (name)}
    <path
      d={`M${String(x)},120 V352`}
      data-testid={testid}
      stroke-width={width}
      stroke-linecap="round"
      class="stroke-light"
      style:animation-play-state={playing ? 'running' : 'paused'}
    />
    <g transform={`translate(${String(x)})`}>
      <clipPath id={`${id}-${testid}`}>
        <path d="M-60,140 V330 A30,30 0 0 0 -30,360 H30 A30,30 0 0 0 60,330 V140 Z" />
      </clipPath>
      <g clip-path={`url(#${id}-${testid})`}>
        <rect
          data-testid="water"
          x="-60"
          y="351"
          width="120"
          height={FULL + 10}
          class={`fill-light ${GLIDE}`}
          style:transform={`translateY(${String((-FULL * time) / 2)}px)`}
        />
      </g>
      <path
        d="M-60,150 V330 A30,30 0 0 0 -30,360 H30 A30,30 0 0 0 60,330 V150"
        stroke-width="18"
        stroke-linecap="round"
        class="stroke-foreground"
      />
      <g text-anchor="middle" class="fill-foreground font-display text-[18px] font-bold">
        <text y="396">{name}</text>
        <text y="420">{word}</text>
      </g>
    </g>
  {/each}
  <!-- The box and its two lights; the hairdryer, blowing down. -->
  <rect x="48" y="78" width="84" height="40" rx="16" class="fill-foreground" />
  <circle cx="72" cy="98" r="5" class="fill-light" />
  <circle cx="90" cy="98" r="5" class="fill-background" />
  <path d="M338,96 H366" stroke-width="18" stroke-linecap="round" class="stroke-foreground" />
  <path
    d="M298,104 H322 V124 H298 Z"
    stroke-width="10"
    stroke-linejoin="round"
    class="fill-foreground stroke-foreground"
  />
  <circle cx="310" cy="96" r="25" class="fill-foreground" />
  <circle cx="310" cy="96" r="9" class="fill-background" />
  <g
    data-testid="same"
    class="transition-opacity duration-500 motion-reduce:transition-none"
    style:opacity={time === 2 ? 1 : 0}
  >
    <path
      d="M166,201 H236"
      stroke-width="6"
      stroke-linecap="round"
      stroke-dasharray="0.1 14"
      class="stroke-foreground"
    />
    <g text-anchor="middle" class="fill-foreground font-display text-[18px] font-bold">
      <text x="200" y="240">presque</text>
      <text x="200" y="262">autant</text>
    </g>
  </g>
</svg>

<style>
  /* Seven minutes a day: the jet only comes now and then. Opacity only. */
  [data-testid='jet'] {
    animation: now-and-then 3s linear infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    [data-testid='jet'] {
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
