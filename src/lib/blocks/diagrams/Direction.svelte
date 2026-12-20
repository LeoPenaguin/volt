<!-- A wire with charges moving along it. Step 0: always the same way (direct current). Step 1: back and forth
     (alternating current). -->
<script lang="ts">
  import type { DiagramProps } from './types.ts'

  let { step, playing, label }: DiagramProps = $props()

  const id = $props.id()
  const CHARGE_COUNT = 10
  const GAP = 50 // px between charges along the wire; repeated in the keyframes
  const alternating = $derived(step >= 1)
</script>

<svg viewBox="0 0 400 440" role="img" aria-label={label} class="size-full" data-step={step} fill="none">
  <clipPath id={`${id}-wire`}><rect x="174" y="4" width="52" height="432" rx="26" /></clipPath>
  <rect x="174" y="4" width="52" height="432" rx="26" class="fill-foreground" />
  <g clip-path={`url(#${id}-wire)`}>
    <g
      data-testid="charges"
      data-motion={alternating ? 'back-and-forth' : 'one-way'}
      style:animation-play-state={playing ? 'running' : 'paused'}
    >
      {#each Array.from({ length: CHARGE_COUNT }, (_, index) => index) as index (index)}
        <circle cx="200" cy={index * GAP} r="13" class="fill-light" />
      {/each}
    </g>
  </g>
  <!-- Arrows: one way down, or both ways. -->
  <g stroke-width="14" stroke-linecap="round" stroke-linejoin="round" class="stroke-foreground">
    <path d="M86,160 V276 M58,250 L86,278 L114,250" />
    <path
      data-testid="back-arrow"
      d="M314,278 V162 M286,188 L314,160 L342,188"
      class="transition-opacity duration-500 motion-reduce:transition-none"
      style:opacity={alternating ? 1 : 0}
    />
  </g>
</svg>

<style>
  g[data-motion='one-way'] {
    animation: one-way 0.9s linear infinite;
  }

  g[data-motion='back-and-forth'] {
    animation: back-and-forth 0.9s ease-in-out infinite alternate;
  }

  @media (prefers-reduced-motion: reduce) {
    g[data-motion] {
      animation-play-state: paused !important;
    }
  }

  /* One gap per loop, so the charges seem to flow on for ever. Transform only. */
  @keyframes one-way {
    from {
      transform: translateY(-50px);
    }
  }

  @keyframes back-and-forth {
    from {
      transform: translateY(-50px);
    }
  }
</style>
