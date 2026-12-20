<!-- The five layers of electronics, stacked like floors from the ground up. Each step adds the next floor and
     highlights it. -->
<script lang="ts" module>
  // From the ground up.
  export const FLOORS = ['Électrique', 'Électromécanique', 'Électronique', 'Numérique', 'Logiciel']
</script>

<script lang="ts">
  import type { DiagramProps } from './types.ts'

  let { step, label }: DiagramProps = $props()

  const FLOOR_HEIGHT = 52 // px in the viewBox, gap included
</script>

<svg viewBox="0 0 240 280" role="img" aria-label={label} class="size-full" data-step={step}>
  {#each FLOORS as floor, index (floor)}
    <g
      data-testid="floor"
      data-current={index === step}
      class="transition duration-500 motion-reduce:transition-none"
      style:opacity={index <= step ? 1 : 0}
      style:transform={index <= step ? 'none' : 'translateY(-16px)'}
    >
      <rect
        x="20"
        y={276 - (index + 1) * FLOOR_HEIGHT}
        width="200"
        height={FLOOR_HEIGHT - 8}
        stroke-width="3"
        class={index === step ? 'fill-highlight stroke-foreground' : 'fill-card stroke-foreground'}
      />
      <text
        x="120"
        y={276 - (index + 1) * FLOOR_HEIGHT + (FLOOR_HEIGHT - 8) / 2}
        text-anchor="middle"
        dominant-baseline="central"
        class={[
          'font-display text-[17px] font-extrabold',
          index === step ? 'fill-accent-foreground' : 'fill-foreground',
        ]}
      >
        {floor}
      </text>
    </g>
  {/each}
</svg>
