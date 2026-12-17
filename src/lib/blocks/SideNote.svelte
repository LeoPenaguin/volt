<!-- Folded aside: a formula, an anecdote or a safety point, never needed to follow the scene. -->
<script lang="ts">
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down'
  import { feel } from '#lib/haptics.ts'
  import RichText from './inline/RichText.svelte'
  import type { SideNoteContent } from '#lib/content/schema.ts'

  let { label, text }: SideNoteContent = $props()
</script>

<details class="group frame bg-card shadow-hard">
  <summary
    onclick={() => {
      feel('touch')
    }}
    class="flex cursor-pointer list-none items-center justify-between gap-3 p-4 font-display text-lg font-bold hover:bg-highlight hover:text-accent-foreground [&::-webkit-details-marker]:hidden"
  >
    {label}
    <ChevronDownIcon
      aria-hidden="true"
      class="shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none"
    />
  </summary>
  <p class="border-t-(length:--border-width) p-4"><RichText {text} /></p>
</details>
