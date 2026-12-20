<!-- How far a notion is read: a wire that waves across the screen, done up to a bead at the scene on screen. -->
<script lang="ts">
  let { position, total }: { position: number; total: number } = $props()

  const WAVE = 'M10,12 C50,2 80,22 120,12 S200,2 240,12 S310,22 332,12'
  const LENGTH = 1000 // of the wave, as pathLength declares it
  const GLIDE = 'duration-400 ease-in-out motion-reduce:transition-none'
</script>

<div
  role="progressbar"
  aria-label="Progression"
  aria-valuemin={0}
  aria-valuemax={total}
  aria-valuenow={position}
  aria-valuetext={`Scène ${String(position)} sur ${String(total)}`}
  class="h-(--wave-height)"
>
  <svg
    viewBox="0 0 342 24"
    aria-hidden="true"
    class="size-full overflow-visible"
    fill="none"
    stroke-width="8"
    stroke-linecap="round"
  >
    <path d={WAVE} style:stroke="color-mix(in srgb, var(--ink) 35%, var(--paper))" />
    <path
      d={WAVE}
      pathLength={LENGTH}
      class={`stroke-foreground transition-[stroke-dasharray] ${GLIDE}`}
      style:stroke-dasharray={`${String((LENGTH * position) / total)} ${String(2 * LENGTH)}`}
    />
    <circle
      data-testid="bead"
      r="9"
      stroke="none"
      class={`fill-foreground transition-[offset-distance] ${GLIDE}`}
      style:offset-path={`path('${WAVE}')`}
      style:offset-distance={`${String((100 * position) / total)}%`}
    />
  </svg>
</div>
