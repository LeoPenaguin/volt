<!-- Everyday objects, each going up to its floor of electronics. Steps 0 to 2: a toaster, a fan, a torch, one floor
     higher each time. Step 3: a phone, which lights every floor. -->
<script lang="ts">
  import { FLOORS } from './Layers.svelte'
  import type { DiagramProps } from './types.ts'

  let { step, label }: DiagramProps = $props()

  const FLOOR_HEIGHT = 52 // px in the viewBox, gap included
  const PHONE_STEP = 3
  const topOf = (floor: number) => 276 - (floor + 1) * FLOOR_HEIGHT
</script>

{#snippet toaster()}
  <!-- Two slices of bread sticking out, and the lever on the side. -->
  <path d="M-19 0 V-19 H-3 V0 Z M3 0 V-19 H19 V0 Z" stroke-width="3" class="fill-background stroke-foreground" />
  <path d="M-26 19 V2 Q-26 -7 -17 -7 H17 Q26 -7 26 2 V19 Z" class="fill-foreground" />
  <path d="M26 3 H34" stroke-width="5" stroke-linecap="round" class="stroke-foreground" />
{/snippet}

{#snippet fan()}
  <path d="M0 -2 V20 M-14 20 H14" stroke-width="5" stroke-linecap="round" class="stroke-foreground" />
  <circle cy="-4" r="17" class="fill-foreground" />
  <path d="M0 -4 V-16 M0 -4 L10 3 M0 -4 L-10 3" stroke-width="6" stroke-linecap="round" class="stroke-background" />
{/snippet}

{#snippet torch()}
  <rect x="-30" y="-8" width="36" height="16" rx="3" class="fill-foreground" />
  <path d="M6 -8 L18 -16 V16 L6 8 Z" class="fill-foreground" />
  <path d="M24 -10 L32 -14 M25 0 H34 M24 10 L32 14" stroke-width="4" stroke-linecap="round" class="stroke-foreground" />
{/snippet}

<svg viewBox="0 0 240 280" role="img" aria-label={label} class="size-full" data-step={step}>
  {#each FLOORS as floor, index (floor)}
    {@const lit = index === step || step >= PHONE_STEP}
    <rect
      data-testid="floor"
      data-lit={lit}
      x="3"
      y={topOf(index)}
      width="154"
      height={FLOOR_HEIGHT - 8}
      stroke-width="3"
      class={lit ? 'fill-highlight stroke-foreground' : 'fill-card stroke-foreground'}
    />
    <text
      x="80"
      y={topOf(index) + (FLOOR_HEIGHT - 8) / 2}
      text-anchor="middle"
      dominant-baseline="central"
      class={['font-display text-[16px] font-extrabold', lit ? 'fill-accent-foreground' : 'fill-foreground']}
    >
      {floor}
    </text>
  {/each}
  {#each [toaster, fan, torch] as object, index (index)}
    <g transform={`translate(200 ${String(topOf(index) + (FLOOR_HEIGHT - 8) / 2)})`}>
      <g
        data-testid="object"
        class="transition duration-500 motion-reduce:transition-none"
        style:opacity={index <= step ? 1 : 0}
        style:transform={index <= step ? 'none' : `translateY(${String(FLOOR_HEIGHT)}px)`}
      >
        {@render object()}
      </g>
    </g>
  {/each}
  <g
    data-testid="object"
    class="transition duration-500 motion-reduce:transition-none"
    style:opacity={step >= PHONE_STEP ? 1 : 0}
    style:transform={step >= PHONE_STEP ? 'none' : `translateY(${String(FLOOR_HEIGHT)}px)`}
  >
    <rect x="175" y={topOf(4)} width="50" height="94" rx="9" class="fill-foreground" />
    <rect x="181" y={topOf(4) + 9} width="38" height="70" rx="2" class="fill-background" />
    <circle cx="200" cy={topOf(4) + 86} r="3" class="fill-background" />
  </g>
</svg>
