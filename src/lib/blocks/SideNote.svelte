<!-- Folded aside: a formula, an anecdote or a safety point, never needed to follow the scene. -->
<script lang="ts">
  import type { SideNoteContent } from './types'

  let { label, text }: SideNoteContent = $props()
</script>

<details class="border-2 border-foreground p-4">
  <summary class="cursor-pointer font-semibold">{label}</summary>
  <p class="mt-2">{text}</p>
</details>
