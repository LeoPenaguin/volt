<!-- The same tank, low then high: the higher it sits, the harder the water pushes out of the tap. Step 0: low tank,
     short jet. Step 1: high tank, long jet. -->
<script lang="ts">
  import type { DiagramProps } from './types.ts'

  let { step, label }: DiagramProps = $props()

  const id = $props.id()
  const LOW_DROP = 140 // px the tank sits lower at step 0
  const high = $derived(step >= 1)
  const ELBOW = 'M100,310 V330 A40,40 0 0 0 140,370 H214'
  const JETS = [
    { d: 'M222,370 C244,370 252,386 254,428', high: false },
    { d: 'M222,370 C300,366 358,382 372,428', high: true },
  ]
</script>

<svg viewBox="0 0 400 440" role="img" aria-label={label} class="size-full" data-step={step} fill="none">
  {#each JETS as jet (jet.d)}
    <path
      d={jet.d}
      data-testid="jet"
      stroke-width="18"
      stroke-linecap="round"
      class="stroke-light transition-opacity duration-700 motion-reduce:transition-none"
      style:opacity={jet.high === high ? 1 : 0}
    />
  {/each}
  <!-- The tank slides with its pipe, whose lower end stays out of sight behind this cut. -->
  <clipPath id={`${id}-above`}><rect width="400" height="322" /></clipPath>
  <path d={ELBOW} stroke-width="42" class="stroke-foreground" />
  <g clip-path={`url(#${id}-above)`}>
    <g
      data-testid="tank"
      class="transition-transform duration-700 ease-in-out motion-reduce:transition-none"
      style:transform={high ? 'none' : `translateY(${String(LOW_DROP)}px)`}
    >
      <path d="M100,160 V340" stroke-width="42" class="stroke-foreground" />
      <path d="M34,70 H166 V106 A44,44 0 0 1 122,150 H78 A44,44 0 0 1 34,106 Z" class="fill-light" />
      <path
        d="M30,30 V106 A48,48 0 0 0 78,154 H122 A48,48 0 0 0 170,106 V30"
        stroke-width="18"
        stroke-linecap="round"
        class="stroke-foreground"
      />
      <path d="M100,140 V340" stroke-width="20" class="stroke-light" />
    </g>
  </g>
  <path d={ELBOW} stroke-width="20" class="stroke-light" />
  <path d="M214,350 V390" stroke-width="14" stroke-linecap="round" class="stroke-foreground" />
</svg>
