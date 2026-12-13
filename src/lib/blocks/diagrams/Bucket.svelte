<!-- A tap filling a bucket: how hard it runs is the power, what piles up in the bucket is the energy. Step 0: tap open,
     bucket empty. Step 1: after an hour, a third full. Step 2: after three hours, full. -->
<script lang="ts">
  import type { DiagramProps } from './types.ts'

  let { step, playing, label }: DiagramProps = $props()

  const FILL = [0, 1 / 3, 1] // share of the bucket filled at each step
</script>

<svg viewBox="0 0 240 280" role="img" aria-label={label} class="w-full max-w-xs" data-step={step}>
  <!-- Tap -->
  <path d="M30 30 H130 V60" fill="none" stroke-width="18" class="stroke-foreground" />
  <rect x="112" y="58" width="36" height="14" class="fill-foreground" />
  <rect
    data-testid="stream"
    x="122"
    y="72"
    width="16"
    height="178"
    class="fill-sky-400"
    style:animation-play-state={playing ? 'running' : 'paused'}
  />
  <!-- Bucket: the water rises from the bottom, scaled from there. -->
  <rect
    data-testid="water"
    x="73"
    y="150"
    width="114"
    height="100"
    class="origin-bottom fill-sky-400 transition-transform duration-700 transform-fill motion-reduce:transition-none"
    style:transform={`scaleY(${String(FILL[step] ?? 1)})`}
  />
  <path d="M70 140 V252 H190 V140" fill="none" stroke-width="6" class="stroke-foreground" />
</svg>

<style>
  /* The stream shimmers: a light pulse of opacity, nothing that moves geometry. */
  rect[data-testid='stream'] {
    animation: shimmer 0.8s ease-in-out infinite alternate;
  }

  @media (prefers-reduced-motion: reduce) {
    rect[data-testid='stream'] {
      animation: none;
    }
  }

  @keyframes shimmer {
    to {
      opacity: 0.7;
    }
  }
</style>
