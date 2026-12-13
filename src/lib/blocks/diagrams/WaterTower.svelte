<!-- The same tank, low then high: the higher it sits, the harder the water pushes out of the tap. Step 0: low tank,
     short jet. Step 1: high tank, long jet. -->
<script lang="ts">
  import type { DiagramProps } from './types.ts'

  let { step, label }: DiagramProps = $props()

  const LOW_DROP = 140 // px the tank sits lower at step 0
  const high = $derived(step >= 1)
</script>

<svg viewBox="0 0 240 280" role="img" aria-label={label} class="w-full max-w-xs" data-step={step}>
  <!-- Pipe down from the tank: scaled from its bottom so it always meets the tank. -->
  <rect
    data-testid="pipe"
    x="66"
    y="90"
    width="18"
    height="150"
    stroke-width="4"
    class="origin-bottom fill-sky-300 stroke-foreground transition-transform duration-700 transform-fill motion-reduce:transition-none"
    style:transform={high ? 'none' : `scaleY(${String(10 / 150)})`}
  />
  <rect x="66" y="232" width="74" height="18" stroke-width="4" class="fill-sky-300 stroke-foreground" />
  <rect
    data-testid="jet"
    x="142"
    y="236"
    width="90"
    height="10"
    class="origin-left fill-sky-500 transition-transform duration-700 transform-fill motion-reduce:transition-none"
    style:transform={high ? 'none' : 'scaleX(0.3)'}
  />
  <g
    data-testid="tank"
    class="transition-transform duration-700 motion-reduce:transition-none"
    style:transform={high ? 'none' : `translateY(${String(LOW_DROP)}px)`}
  >
    <rect x="30" y="30" width="90" height="60" stroke-width="6" class="fill-card stroke-foreground" />
    <rect x="33" y="48" width="84" height="39" class="fill-sky-300" />
  </g>
  <line x1="10" y1="262" x2="230" y2="262" stroke-width="6" class="stroke-foreground" />
</svg>
