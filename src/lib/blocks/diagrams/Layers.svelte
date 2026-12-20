<!-- The five layers of electronics, stacked like floors from the ground up. Each step adds the next floor and
     highlights it. -->
<script lang="ts">
  import Floor from './parts/Floor.svelte'
  import { FLOORS, middleOf } from './parts/floors.ts'
  import type { DiagramProps } from './types.ts'

  let { step, label }: DiagramProps = $props()
</script>

<svg viewBox="0 0 400 440" role="img" aria-label={label} class="size-full" data-step={step}>
  {#each FLOORS as floor, index (floor)}
    <g
      data-testid="floor"
      data-current={index === step}
      class="transition duration-500 ease-in-out motion-reduce:transition-none"
      style:opacity={index <= step ? 1 : 0}
      style:transform={index <= step ? 'none' : 'translateY(-24px)'}
    >
      <Floor name={floor} x={30} width={340} middle={middleOf(index)} lit={index === step} />
    </g>
  {/each}
</svg>
