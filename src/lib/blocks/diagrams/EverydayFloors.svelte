<!-- Everyday objects, each going up to its floor of electronics. Steps 0 to 2: a toaster, a fan, a torch, one floor
     higher each time. Step 3: a phone, which lights every floor. -->
<script lang="ts">
  import Floor from './parts/Floor.svelte'
  import { FLOOR_HEIGHT, FLOORS, middleOf } from './parts/floors.ts'
  import type { DiagramProps } from './types.ts'

  let { step, label }: DiagramProps = $props()

  const PHONE_STEP = 3
</script>

{#snippet toaster()}
  <!-- Two slices of bread sticking out, and the lever on the side. -->
  <path
    d="M-19 0 V-19 H-3 V0 Z M3 0 V-19 H19 V0 Z"
    stroke-width="4"
    stroke-linejoin="round"
    class="fill-background stroke-foreground"
  />
  <path d="M-26 19 V2 Q-26 -7 -17 -7 H17 Q26 -7 26 2 V11 Q26 19 18 19 H-18 Q-26 19 -26 11 Z" class="fill-foreground" />
  <path d="M26 3 H34" stroke-width="5" stroke-linecap="round" class="stroke-foreground" />
{/snippet}

{#snippet fan()}
  <path d="M0 -2 V20 M-14 20 H14" stroke-width="5" stroke-linecap="round" class="stroke-foreground" />
  <circle cy="-4" r="17" class="fill-foreground" />
  <path d="M0 -4 V-16 M0 -4 L10 3 M0 -4 L-10 3" stroke-width="6" stroke-linecap="round" class="stroke-background" />
{/snippet}

{#snippet torch()}
  <rect x="-30" y="-8" width="36" height="16" rx="3" class="fill-foreground" />
  <path
    d="M6 -8 L18 -16 V16 L6 8 Z"
    stroke-width="4"
    stroke-linejoin="round"
    class="fill-foreground stroke-foreground"
  />
  <path d="M24 -10 L32 -14 M25 0 H34 M24 10 L32 14" stroke-width="4" stroke-linecap="round" class="stroke-foreground" />
{/snippet}

<svg viewBox="0 0 400 440" role="img" aria-label={label} class="size-full" data-step={step}>
  {#each FLOORS as floor, index (floor)}
    {@const lit = index === step || step >= PHONE_STEP}
    <g data-testid="floor" data-lit={lit}>
      <Floor name={floor} x={6} width={252} middle={middleOf(index)} {lit} />
    </g>
  {/each}
  {#each [toaster, fan, torch] as object, index (index)}
    <g transform={`translate(328 ${String(middleOf(index))}) scale(1.6)`}>
      <g
        data-testid="object"
        class="transition duration-500 ease-in-out motion-reduce:transition-none"
        style:opacity={index <= step ? 1 : 0}
        style:transform={index <= step ? 'none' : `translateY(${String(FLOOR_HEIGHT / 2)}px)`}
      >
        {@render object()}
      </g>
    </g>
  {/each}
  <g
    data-testid="object"
    class="transition duration-500 ease-in-out motion-reduce:transition-none"
    style:opacity={step >= PHONE_STEP ? 1 : 0}
    style:transform={step >= PHONE_STEP ? 'none' : `translateY(${String(FLOOR_HEIGHT)}px)`}
  >
    <rect x="286" y="14" width="84" height="150" rx="20" class="fill-foreground" />
    <rect x="296" y="28" width="64" height="108" rx="10" class="fill-light" />
    <circle cx="328" cy="150" r="5" class="fill-background" />
  </g>
</svg>
