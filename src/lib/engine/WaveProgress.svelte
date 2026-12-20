<!-- How far a notion is read: a wire that waves across the screen, done up to a bead at the scene on screen. -->
<script lang="ts">
  let { position, total }: { position: number; total: number } = $props()

  // A sine: seven equal half waves, 46 long and 10 high. The handles, 36 % of the length, are what makes it one.
  const WAVE =
    'M10,17 C26.75,17 39.25,7 56,7 S85.25,17 102,17 S131.25,7 148,7 S177.25,17 194,17 S223.25,7 240,7 S269.25,17 286,17 S315.25,7 332,7'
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
