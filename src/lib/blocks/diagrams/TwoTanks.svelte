<!-- Only a difference of height pushes. Step 0: two tanks side by side at the same height, nothing flows. Step 1: one
     goes up, the water runs to the other. Step 2: a bird with both feet on the same wire, no difference between them. -->
<script lang="ts">
  import Pearls from './parts/Pearls.svelte'
  import type { DiagramProps } from './types.ts'

  let { step, playing, label }: DiagramProps = $props()

  const id = $props.id()
  const RISE = 130 // px the left tank goes up
  const PIPE = 'M80,340 V350 A40,40 0 0 0 120,390 H280 A40,40 0 0 0 320,350 V340'
  const high = $derived(step >= 1)
  const bird = $derived(step >= 2)
  const FADING = 'transition-opacity duration-500 motion-reduce:transition-none'
</script>

<!-- A tank with the pipe under it, longer than shown: its lower end stays out of sight behind the cut. -->
{#snippet tank(x: number)}
  <g transform={`translate(${String(x)})`}>
    <path d="M0,300 V480" stroke-width="42" class="stroke-foreground" />
    <path d="M-46,208 H46 V260 A36,36 0 0 1 10,296 H-10 A36,36 0 0 1 -46,260 Z" class="fill-light" />
    <path
      d="M-50,170 V260 A40,40 0 0 0 -10,300 H10 A40,40 0 0 0 50,260 V170"
      stroke-width="18"
      stroke-linecap="round"
      class="stroke-foreground"
    />
    <path d="M0,286 V480" stroke-width="20" class="stroke-light" />
  </g>
{/snippet}

<svg viewBox="0 0 400 440" role="img" aria-label={label} class="size-full" data-step={step} fill="none">
  <g data-testid="tanks" class={FADING} style:opacity={bird ? 0 : 1}>
    <clipPath id={`${id}-above`}><rect width="400" height="346" /></clipPath>
    <path d={PIPE} stroke-width="42" class="stroke-foreground" />
    <g clip-path={`url(#${id}-above)`}>
      <g
        data-testid="raised"
        class="transition-transform duration-700 ease-in-out motion-reduce:transition-none"
        style:transform={high ? `translateY(${String(-RISE)}px)` : 'none'}
      >
        {@render tank(80)}
      </g>
      {@render tank(320)}
    </g>
    <path d={PIPE} stroke-width="20" class="stroke-light" />
    <Pearls
      d={PIPE}
      beads={8}
      moving={playing && step === 1}
      data-testid="flow"
      class="stroke-dark"
      style="opacity: {step === 1 ? 1 : 0}"
    />
    <!-- The difference of height between the two waters. -->
    <g
      data-testid="difference"
      class={`stroke-foreground ${FADING}`}
      style:opacity={high ? 1 : 0}
      stroke-width="8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M152,78 H248 M152,208 H248" stroke-width="6" stroke-dasharray="0.1 14" />
      <path d="M200,98 V188 M188,110 L200,96 L212,110 M188,176 L200,190 L212,176" />
    </g>
    <text
      x="226"
      y="150"
      class={`fill-foreground font-display text-[20px] font-bold ${FADING}`}
      style:opacity={high ? 1 : 0}
    >
      hauteur
    </text>
  </g>
  <g data-testid="bird" class={FADING} style:opacity={bird ? 1 : 0} stroke-linecap="round" stroke-linejoin="round">
    <path d="M-10,330 Q200,356 410,330" stroke-width="18" class="stroke-foreground" />
    <path d="M182,270 V334 M222,270 V334" stroke-width="8" class="stroke-foreground" />
    <path d="M150,220 L78,250 L140,258 Z" stroke-width="18" class="fill-foreground stroke-foreground" />
    <ellipse cx="198" cy="228" rx="76" ry="56" class="fill-foreground" />
    <circle cx="262" cy="172" r="38" class="fill-foreground" />
    <path d="M302,166 L326,176 L302,184 Z" stroke-width="10" class="fill-light stroke-light" />
    <circle cx="272" cy="164" r="7" class="fill-background" />
    <path d="M152,216 Q188,270 232,224" stroke-width="8" class="stroke-background" />
  </g>
</svg>
