<svelte:options namespace="svg" />

<!-- The lamp of every drawing, at the top of the loop. Lighting it only fades in what is drawn ready: the halo is a
     gradient, never a filter, which froze iPhones. -->
<script lang="ts">
  let { lit }: { lit: boolean } = $props()

  const id = $props.id()
  const COIL = `M182,110 V84 ${'c-9,-2 -7,-14 4.5,-14 s13.5,12 4.5,14 '.repeat(4)} V110`
  const FADING = 'transition-opacity duration-500 ease-in-out motion-reduce:transition-none'
</script>

<g fill="none" stroke-linecap="round" stroke-linejoin="round">
  <radialGradient id={`${id}-halo`}>
    <stop offset="0" stop-color="var(--light)" />
    <stop offset="1" stop-color="var(--light)" stop-opacity="0" />
  </radialGradient>
  <circle cx="200" cy="80" r="112" fill={`url(#${id}-halo)`} class={FADING} style:opacity={lit ? 1 : 0} />
  <circle cx="200" cy="80" r="46" stroke-width="16" class="fill-background stroke-foreground" />
  <path d={COIL} stroke-width="5" class="stroke-foreground" />
  <g data-testid="lit" class={FADING} style:opacity={lit ? 1 : 0}>
    <circle cx="200" cy="80" r="38" class="fill-light" />
    <path d={COIL} stroke-width="5" class="stroke-dark" />
  </g>
</g>
