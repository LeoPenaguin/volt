<!-- One idea in two or three sentences, with an optional block under it and a side note. framed: the text sits on a
     card, readable over a backdrop. -->
<script lang="ts">
  import type { Snippet } from 'svelte'
  import RichText from './inline/RichText.svelte'
  import Screen from './Screen.svelte'
  import SideNote from './SideNote.svelte'
  import type { SideNoteContent } from '#lib/content/schema.ts'

  type Props = { text: string; note?: SideNoteContent; framed?: boolean; children?: Snippet }

  let { text, note, framed = false, children }: Props = $props()
</script>

<Screen>
  <p
    class={[
      'font-display text-[calc(2rem*var(--fit,1))] leading-[1.2] font-extrabold text-balance whitespace-pre-line',
      framed && 'frame bg-card p-5 shadow-soft',
    ]}
  >
    <RichText {text} />
  </p>
  {@render children?.()}
  {#if note}
    <SideNote {...note} />
  {/if}
</Screen>
