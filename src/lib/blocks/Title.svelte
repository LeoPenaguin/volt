<!-- One idea in two or three sentences, centred on the screen, with an optional block under it, a link back to the
     notion grid and a side note. -->
<script lang="ts">
  import type { Snippet } from 'svelte'
  import { resolve } from '$app/paths'
  import RichText from './inline/RichText.svelte'
  import SideNote from './SideNote.svelte'
  import type { SideNoteContent } from './types'

  let { text, note, home, children }: { text: string; note?: SideNoteContent; home?: string; children?: Snippet } =
    $props()
</script>

<div
  class="mx-auto flex min-h-dvh max-w-xl flex-col justify-center gap-8 pr-[max(env(safe-area-inset-right),1.5rem)] pb-[env(safe-area-inset-bottom)] pl-[max(env(safe-area-inset-left),1.5rem)]"
>
  <p class="font-display text-4xl font-extrabold text-balance whitespace-pre-line"><RichText {text} /></p>
  {@render children?.()}
  {#if home}
    <a
      href={resolve('/')}
      class="frame self-start bg-highlight px-5 py-3 font-display text-xl font-bold shadow-hard transition-transform active:translate-1 active:shadow-none motion-reduce:transition-none"
    >
      {home}
    </a>
  {/if}
  {#if note}
    <SideNote {...note} />
  {/if}
</div>
