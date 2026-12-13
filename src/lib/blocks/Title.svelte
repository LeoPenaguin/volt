<!-- One idea in two or three sentences, centred on the screen, with an optional side note. -->
<script lang="ts">
  import RichText from './inline/RichText.svelte'
  import SideNote from './SideNote.svelte'
  import type { SideNoteContent } from './types'

  let { text, note }: { text: string; note?: SideNoteContent } = $props()
</script>

<div
  class="mx-auto flex min-h-dvh max-w-xl flex-col justify-center gap-8 pr-[max(env(safe-area-inset-right),1.5rem)] pb-[env(safe-area-inset-bottom)] pl-[max(env(safe-area-inset-left),1.5rem)]"
>
  <p class="font-display text-4xl font-extrabold text-balance"><RichText {text} /></p>
  {#if note}
    <SideNote {...note} />
  {/if}
</div>
