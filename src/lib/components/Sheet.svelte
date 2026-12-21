<!-- A modal sheet that rises from the bottom of the screen over the page, up to --sheet-top. Dragged down by the header
     of what it holds, it follows the finger and closes past a share of its height or on a fling, else springs back;
     scenes scrolling below the header are left alone. It plays its way out however it is removed, a route change
     included. Keeps the focus by making the rest inert: the caller does that. -->
<script lang="ts">
  import type { Snippet } from 'svelte'
  import { cubicInOut } from 'svelte/easing'
  import type { HTMLAttributes } from 'svelte/elements'

  // label: the name read for the dialog. rise: plays its way in; not when the page opens on it, already drawn.
  // still: reduced motion, a fade instead of a slide. onclose: Escape or a drag asks to close; the caller removes
  // the sheet.
  type Props = HTMLAttributes<HTMLDivElement> & {
    label: string
    rise: boolean
    still: boolean
    onclose: () => void
    children: Snippet
  }

  let { label, rise, still, onclose, children, ...attributes }: Props = $props()

  const SHEET_MS = 400 // the veil over the home page takes as long
  const FADE_MS = 200
  const SETTLE_MS = 200 // back in place after a short drag
  const CLOSE_SHARE = 0.3 // of its height: dragged further, it closes
  const FLING_PX_PER_MS = 0.5 // faster down on release, it closes

  let sheet: HTMLDivElement
  // The drag, outside reactive state: it moves the sheet every frame.
  let start: number | null = null // where the finger went down
  let last = { y: 0, time: 0 }
  let speed = 0 // px/ms, downwards, over the last move
  let dragged = 0 // px

  $effect(() => {
    sheet.focus()
  })

  // From where it is, dragged or not, to below the screen; the same backwards on the way in.
  function slide(node: HTMLElement) {
    if (still) return { duration: FADE_MS, css: (shown: number) => `opacity: ${String(shown)}` }
    const height = node.offsetHeight
    return {
      duration: SHEET_MS,
      easing: cubicInOut,
      css: (_: number, hidden: number) => `transform: translateY(${String(dragged + hidden * (height - dragged))}px)`,
    }
  }

  function arrive(node: HTMLElement) {
    return rise ? slide(node) : { duration: 0 }
  }

  function grab(event: PointerEvent) {
    if (!(event.target instanceof Element) || !event.target.closest('header')) return
    start = event.clientY
    last = { y: event.clientY, time: event.timeStamp }
    speed = 0
  }

  function drag(event: PointerEvent) {
    if (start === null) return
    speed = (event.clientY - last.y) / Math.max(event.timeStamp - last.time, 1)
    last = { y: event.clientY, time: event.timeStamp }
    dragged = Math.max(0, event.clientY - start)
    sheet.style.transform = `translateY(${String(dragged)}px)`
  }

  function drop() {
    if (start === null) return
    start = null
    if (dragged > CLOSE_SHARE * sheet.offsetHeight || speed > FLING_PX_PER_MS) {
      onclose()
      return
    }
    sheet.animate([{ transform: `translateY(${String(dragged)}px)` }, { transform: 'none' }], {
      duration: SETTLE_MS,
      easing: 'ease-out',
    })
    sheet.style.transform = ''
    dragged = 0
  }
</script>

<svelte:window onpointermove={drag} onpointerup={drop} onpointercancel={drop} />

<div
  bind:this={sheet}
  {...attributes}
  data-sheet
  role="dialog"
  aria-modal="true"
  aria-label={label}
  tabindex="-1"
  class="fixed inset-x-0 top-(--sheet-top) bottom-0 z-50 overflow-hidden rounded-t-[34px] bg-background text-foreground outline-none"
  in:arrive|global
  out:slide|global
  onpointerdown={grab}
  onkeydown={(event) => {
    if (event.key === 'Escape') onclose()
  }}
>
  <!-- In the colour of the part of the wave still to read. Under the finger, the header below takes the drag. -->
  <div
    aria-hidden="true"
    class="pointer-events-none absolute top-2 left-1/2 z-20 h-1.25 w-10 -translate-x-1/2 rounded-full"
    style:background-color="color-mix(in srgb, var(--ink) 35%, var(--paper))"
  ></div>
  {@render children()}
</div>
