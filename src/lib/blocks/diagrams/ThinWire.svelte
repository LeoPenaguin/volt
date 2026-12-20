<!-- One loop, a thick wire and a thin one. Step 0: no current, both alike. Step 1: the current flows, the thin wire holds
     it back and glows. Step 2: the same current in the thick wire, which stays cold. -->
<script lang="ts">
  import Battery from './parts/Battery.svelte'
  import Pearls from './parts/Pearls.svelte'
  import type { DiagramProps } from './types.ts'

  let { step, playing, label }: DiagramProps = $props()

  const id = $props.id()
  const THICK =
    'M130,80 H110 A60,60 0 0 0 50,140 V320 A60,60 0 0 0 110,380 H290 A60,60 0 0 0 350,320 V140 A60,60 0 0 0 290,80 H270'
  const THIN = `M270,80 q-7,-32 -14,0 ${'t-14,0 '.repeat(9)}`
  const flowing = $derived(step >= 1)
  const shown = $derived(`opacity: ${flowing ? '1' : '0'}`)
  const moving = $derived(playing && flowing)
</script>

<svg viewBox="0 0 400 440" role="img" aria-label={label} class="size-full" data-step={step} fill="none">
  <path d={THICK} stroke-width="18" class="stroke-foreground" />
  <path d={THIN} stroke-width="6" stroke-linecap="round" class="stroke-foreground" />
  <g
    data-testid="glow"
    class="transition-opacity duration-1000 ease-in-out motion-reduce:transition-none"
    style:opacity={flowing ? 1 : 0}
  >
    <radialGradient id={`${id}-heat`}>
      <stop offset="0" stop-color="var(--light)" stop-opacity="0.8" />
      <stop offset="1" stop-color="var(--light)" stop-opacity="0" />
    </radialGradient>
    <ellipse cx="200" cy="80" rx="130" ry="70" fill={`url(#${id}-heat)`} />
    <path d={THIN} stroke-width="10" stroke-linecap="round" class="stroke-light" />
  </g>
  <Pearls d={THICK} beads={28} {moving} data-testid="current" style={shown} />
  <!-- Dark on the glowing wire. -->
  <Pearls d={THIN} beads={8} {moving} stroke-width="7" class="stroke-dark" style={shown} />
  <circle cx="130" cy="80" r="13" class="fill-foreground" />
  <circle cx="270" cy="80" r="13" class="fill-foreground" />
  <Battery />
  <g text-anchor="middle" class="fill-foreground font-display text-[20px] font-bold">
    <text x="200" y="172">{flowing ? 'fil fin : chaud' : 'fil fin'}</text>
    <text x="200" y="256">{step >= 2 ? 'gros fil : froid' : 'gros fil'}</text>
  </g>
  <path
    d="M104,249 H70 M296,249 H330"
    stroke-width="5"
    stroke-linecap="round"
    stroke-dasharray="0.1 11"
    class="stroke-foreground"
  />
</svg>
