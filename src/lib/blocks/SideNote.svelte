<!-- Folded aside: a formula, an anecdote or a safety point, never needed to follow the scene. -->
<script lang="ts">
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down'
  import { feel } from '#lib/haptics.ts'
  import RichText from './inline/RichText.svelte'
  import type { SideNoteContent } from '#lib/content/schema.ts'

  let { label, text }: SideNoteContent = $props()
</script>

<details class="group frame overflow-hidden bg-card shadow-soft">
  <summary
    onclick={() => {
      feel('touch')
    }}
    class="flex cursor-pointer list-none items-center justify-between gap-3 min-h-11 px-5 py-[calc(1rem*var(--fit,1))] font-display text-[max(1rem,1.125rem*var(--fit,1))] font-bold hover:bg-muted [&::-webkit-details-marker]:hidden"
  >
    {label}
    <ChevronDownIcon
      aria-hidden="true"
      class="shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none"
    />
  </summary>
  <!-- However long the note, it scrolls within part of the screen rather than push the scene off it. Focusable, so the
       keyboard can scroll it too. -->
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <p
    tabindex="0"
    class="max-h-[40dvh] overflow-y-auto border-t px-5 pt-1 pb-[calc(1.25rem*var(--fit,1))] text-[max(0.875rem,1rem*var(--fit,1))] leading-snug"
  >
    <RichText {text} />
  </p>
</details>
