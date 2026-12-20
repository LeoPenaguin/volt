<!-- One idea in two or three sentences, with an optional block under it, a side note and a link back to the notion
     grid. framed: the text sits on a card, readable over a backdrop. -->
<script lang="ts">
  import type { Snippet } from 'svelte'
  import RichText from './inline/RichText.svelte'
  import Screen from './Screen.svelte'
  import SideNote from './SideNote.svelte'
  import type { SideNoteContent } from '#lib/content/schema.ts'

  type Props = { text: string; note?: SideNoteContent; home?: string; framed?: boolean; children?: Snippet }

  let { text, note, home, framed = false, children }: Props = $props()
</script>

<Screen {home}>
  <p
    class={[
      'font-display text-[calc(var(--text-4xl)*var(--fit,1))] leading-(--text-4xl--line-height) font-extrabold text-balance whitespace-pre-line',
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
