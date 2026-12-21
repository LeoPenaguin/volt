<!-- One idea in two or three sentences, with an optional block under it and a folded formula. framed: the text sits on a
     card, readable over a backdrop. -->
<script lang="ts">
  import type { Snippet } from 'svelte'
  import RichText from './inline/RichText.svelte'
  import Screen from './Screen.svelte'
  import Formula from './Formula.svelte'

  type Props = { text: string; formula?: string; framed?: boolean; children?: Snippet }

  let { text, formula, framed = false, children }: Props = $props()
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
  {#if formula}
    <Formula text={formula} />
  {/if}
</Screen>
