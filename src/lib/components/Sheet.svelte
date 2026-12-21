<!-- A modal sheet that rises from the bottom of the screen over the page, up to --sheet-top. Behind it, the page is
     covered by its ground colour, faded in and out, with what the caller puts above the sheet; a tap there closes it.
     It plays its way out however it is removed, a route change included. Keeps the focus by making the rest inert: the
     caller does that. -->
<script lang="ts">
  import type { Snippet } from 'svelte'
  import { cubicInOut } from 'svelte/easing'
  import type { HTMLAttributes } from 'svelte/elements'
  import { fade } from 'svelte/transition'

  // label: the name read for the dialog. above: shown on the cover, above the sheet. rise: plays its way in; not when
  // the page opens on it, already drawn. still: reduced motion, a fade instead of a slide. onclose: Escape or a tap
  // behind the sheet asks to close; the caller removes the sheet.
  type Props = HTMLAttributes<HTMLDivElement> & {
    label: string
    above: Snippet
    rise: boolean
    still: boolean
    onclose: () => void
    children: Snippet
  }

  let { label, above, rise, still, onclose, children, ...attributes }: Props = $props()

  const SHEET_MS = 400 // the cover behind takes as long
  const FADE_MS = 200

  let sheet: HTMLDivElement

  $effect(() => {
    sheet.focus()
  })

  function slide(node: HTMLElement) {
    if (still) return { duration: FADE_MS, css: (shown: number) => `opacity: ${String(shown)}` }
    const height = node.offsetHeight
    return {
      duration: SHEET_MS,
      easing: cubicInOut,
      css: (_: number, hidden: number) => `transform: translateY(${String(hidden * height)}px)`,
    }
  }

  const cover = (node: HTMLElement) => fade(node, { duration: SHEET_MS })

  // Into place, unless the page opened on it.
  function arrive(node: HTMLElement, transition: (node: HTMLElement) => object) {
    return rise ? transition(node) : { duration: 0 }
  }
</script>

<!-- For a pointer, like the space around any sheet: Escape does the same from the keyboard. -->
<div
  aria-hidden="true"
  class="fixed inset-0 z-40 bg-background"
  in:arrive|global={cover}
  out:cover|global
  onclick={onclose}
>
  {@render above()}
</div>

<div
  bind:this={sheet}
  {...attributes}
  data-sheet
  role="dialog"
  aria-modal="true"
  aria-label={label}
  tabindex="-1"
  class="fixed inset-x-0 top-(--sheet-top) bottom-0 z-50 overflow-hidden rounded-t-(--sheet-radius) bg-background text-foreground outline-none"
  in:arrive|global={slide}
  out:slide|global
  onkeydown={(event) => {
    if (event.key === 'Escape') onclose()
  }}
>
  {@render children()}
</div>
