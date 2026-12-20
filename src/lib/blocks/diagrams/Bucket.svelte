<!-- A tap filling a bucket: how hard it runs is the power, what piles up in the bucket is the energy. Step 0: tap open,
     bucket empty. Step 1: after an hour, a third full. Step 2: after three hours, full. -->
<script lang="ts">
  import type { DiagramProps } from './types.ts'

  let { step, playing, label }: DiagramProps = $props()

  const id = $props.id()
  const FULL = 150 // px the water rises to fill the bucket
  const FILL = [0, 1 / 3, 1] // share of the bucket filled at each step
</script>

<svg viewBox="0 0 400 440" role="img" aria-label={label} class="size-full" data-step={step} fill="none">
  <path
    data-testid="stream"
    d="M200,130 V392"
    stroke-width="20"
    class="stroke-light"
    style:animation-play-state={playing ? 'running' : 'paused'}
  />
  <!-- Tap -->
  <g stroke-linecap="round" class="stroke-foreground">
    <path d="M40,74 H156 A44,44 0 0 1 200,118" stroke-width="34" stroke-linejoin="round" />
    <path d="M112,66 V26 M80,22 H144" stroke-width="18" />
  </g>
  <!-- Bucket: the water rises behind its round bottom. -->
  <clipPath id={`${id}-inside`}>
    <path d="M90,200 V340 A60,60 0 0 0 150,400 H250 A60,60 0 0 0 310,340 V200 Z" />
  </clipPath>
  <g clip-path={`url(#${id}-inside)`}>
    <rect
      data-testid="water"
      x="90"
      y="400"
      width="220"
      height={FULL + 10}
      class="fill-light transition-transform duration-1000 ease-in-out motion-reduce:transition-none"
      style:transform={`translateY(${String(-FULL * (FILL[step] ?? 1))}px)`}
    />
  </g>
  <path
    d="M90,220 V340 A60,60 0 0 0 150,400 H250 A60,60 0 0 0 310,340 V220"
    stroke-width="18"
    stroke-linecap="round"
    class="stroke-foreground"
  />
</svg>

<style>
  /* The stream shimmers: a light pulse of opacity, nothing that moves geometry. */
  [data-testid='stream'] {
    animation: shimmer 0.8s ease-in-out infinite alternate;
  }

  @media (prefers-reduced-motion: reduce) {
    [data-testid='stream'] {
      animation: none;
    }
  }

  @keyframes shimmer {
    to {
      opacity: 0.7;
    }
  }
</style>
