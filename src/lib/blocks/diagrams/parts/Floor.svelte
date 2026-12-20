<svelte:options namespace="svg" />

<!-- One floor of electronics: a pill with its name, filled when lit. -->
<script lang="ts">
  type Props = { name: string; x: number; width: number; middle: number; lit: boolean }

  let { name, x, width, middle, lit }: Props = $props()
</script>

<rect
  {x}
  y={middle - 34}
  {width}
  height="68"
  rx="34"
  stroke-width="6"
  class={['stroke-foreground', lit ? 'fill-foreground' : 'fill-background']}
/>
<text
  x={x + width / 2}
  y={middle}
  text-anchor="middle"
  dominant-baseline="central"
  class={['font-display text-[22px] font-bold', lit ? 'fill-background' : 'fill-foreground']}
>
  {name}
</text>
