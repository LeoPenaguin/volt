<!-- One idea in two or three sentences, centred on the screen, with an optional block under it, a link back to the
     notion grid and a side note. framed: the text sits on paper, readable over a backdrop. -->
<script lang="ts">
  import type { Snippet } from 'svelte'
  import { resolve } from '$app/paths'
  import RichText from './inline/RichText.svelte'
  import SideNote from './SideNote.svelte'
  import type { SideNoteContent } from '#lib/content/schema.ts'

  type Props = { text: string; note?: SideNoteContent; home?: string; framed?: boolean; children?: Snippet }

  let { text, note, home, framed = false, children }: Props = $props()
</script>

<div
  class="mx-auto flex min-h-dvh max-w-xl flex-col justify-center gap-8 pr-[max(env(safe-area-inset-right),1.5rem)] pb-[env(safe-area-inset-bottom)] pl-[max(env(safe-area-inset-left),1.5rem)]"
>
  <p
    class={[
      'font-display text-4xl font-extrabold text-balance whitespace-pre-line',
      framed && 'frame bg-card p-5 shadow-hard',
    ]}
  >
    <RichText {text} />
  </p>
  {@render children?.()}
  {#if home}
    <a
      href={resolve('/')}
      class="frame self-start bg-highlight text-accent-foreground px-5 py-3 font-display text-xl font-bold shadow-hard transition-transform active:translate-1 active:shadow-none motion-reduce:transition-none"
    >
      {home}
    </a>
  {/if}
  {#if note}
    <SideNote {...note} />
  {/if}
</div>
