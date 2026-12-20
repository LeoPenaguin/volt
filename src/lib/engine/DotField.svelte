<!-- Decor behind the scenes: a full-screen grid of dots in the colours of the scene's subjects, gliding from one
     backdrop to the next. Drawn on a canvas frame by frame, outside reactive state. The loop stops once nothing
     moves, and browsers already hold it back in a hidden tab. -->
<script lang="ts">
  import { untrack } from 'svelte'
  import {
    advance,
    approach,
    axisOf,
    BANDS,
    bandOf,
    colorOf,
    displace,
    DOT_RADIUS_SHARE,
    dotSize,
    gridOf,
    liveShots,
    lookOf,
    parseColor,
    type Backdrop,
    type Burst,
    type Color,
    type Frame,
    type Grid,
    type Look,
    type Phases,
    type Shot,
  } from '#lib/dotField.ts'
  import { feel } from '#lib/haptics.ts'

  // still: reduced motion; the grid holds one picture, changes at once and plays no burst. subjectColors: the colour of
  // every subject a backdrop may name.
  type Props = { backdrop: Backdrop | undefined; still: boolean; subjectColors: Record<string, string> }

  let { backdrop, still, subjectColors }: Props = $props()

  const FADE_PER_S = 5 // how fast a backdrop glides into the next one
  const MAX_FRAME_S = 0.05 // a longer gap (tab back in view) counts as this much
  const MAX_PIXEL_RATIO = 2
  const MIN_RADIUS_PX = 0.4
  const TAU = Math.PI * 2

  let canvas: HTMLCanvasElement
  let width = $state(0)
  let height = $state(0)
  let paper: Color
  let look: Look
  let target: Look
  let grid: Grid = { dots: [], step: 0 }
  let shots: Shot[] = []
  let time = 0
  let phases: Phases = { flow: 0, swing: 0 }
  let last = 0
  let request = 0

  $effect(() => {
    const style = getComputedStyle(document.documentElement)
    paper = parseColor(style.getPropertyValue('--paper').trim())
    look = lookOf(undefined, paper, {})
    target = look
    return () => {
      cancelAnimationFrame(request)
    }
  })

  $effect(() => {
    const next = backdrop
    untrack(() => {
      enter(next)
    })
  })

  // A new size or motion setting redraws; reduced motion skips what was still gliding.
  $effect(() => {
    if (still) look = target
    const ratio = Math.min(devicePixelRatio, MAX_PIXEL_RATIO)
    canvas.width = width * ratio
    canvas.height = height * ratio
    grid = gridOf(width, height)
    untrack(wake)
  })

  function enter(next: Backdrop | undefined) {
    target = lookOf(next, paper, subjectColors)
    if (next?.restart) {
      time = 0
      phases = { flow: 0, swing: 0 }
    }
    if (next?.burst) trigger(next.burst)
    wake()
  }

  // From the centre of the screen unless a point is given, such as where the reader tapped.
  // Felt even in reduced motion, which only calms what is seen.
  export function trigger(burst: Burst, x = width / 2, y = height / 2) {
    feel(burst === 'surge' ? 'danger' : 'touch')
    if (still) return
    shots.push({ burst, x, y, start: time })
    wake()
  }

  function wake() {
    if (request) return
    last = performance.now()
    request = requestAnimationFrame(draw)
  }

  function draw(now: number) {
    const elapsed = Math.min((now - last) / 1000, MAX_FRAME_S)
    last = now
    look = still ? target : approach(look, target, 1 - Math.exp(-elapsed * FADE_PER_S))
    if (!still) {
      time += elapsed
      phases = advance(phases, look, elapsed)
    }
    shots = liveShots(shots, time)
    paint({ look, time, phases, shots, width, height })
    const settled = still || (target.presence === 0 && look.presence < 0.001)
    request = settled ? 0 : requestAnimationFrame(draw)
  }

  function paint(frame: Frame) {
    const context = canvas.getContext('2d')
    if (!context) return
    const ratio = canvas.width / Math.max(width, 1)
    context.setTransform(ratio, 0, 0, ratio, 0, 0)
    const gradient = context.createLinearGradient(...axisOf(frame))
    frame.look.background.forEach((color, band) => {
      gradient.addColorStop(band / (BANDS - 1), colorOf(color))
    })
    context.fillStyle = gradient
    context.fillRect(0, 0, width, height)
    // One path per band: a handful of fills a frame, not one per dot.
    const paths = Array.from({ length: BANDS }, () => new Path2D())
    for (const dot of grid.dots) {
      const radius = grid.step * DOT_RADIUS_SHARE * frame.look.size * dotSize(frame, dot)
      if (radius < MIN_RADIUS_PX) continue
      const [x, y] = displace(frame, dot)
      const path = paths[bandOf(frame, dot)]
      path.moveTo(x + radius, y)
      path.arc(x, y, radius, 0, TAU)
    }
    paths.forEach((path, band) => {
      context.fillStyle = colorOf(frame.look.dots[band])
      context.fill(path)
    })
  }
</script>

<svelte:window bind:innerWidth={width} bind:innerHeight={height} />

<canvas bind:this={canvas} class="absolute inset-0 size-full" aria-hidden="true"></canvas>
