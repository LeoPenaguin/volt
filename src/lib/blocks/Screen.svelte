<!-- The screen a scene is given: its content centred, shrunk rather than overflow, with an optional link back to the
     notion grid at the end. full: the content takes the whole height, for a piece that fills the room left. -->
<script lang="ts">
  import type { Snippet } from 'svelte'
  import { resolve } from '$app/paths'
  import { fit } from '#lib/fit.ts'

  let { home, full = false, children }: { home?: string; full?: boolean; children: Snippet } = $props()
</script>

<div
  class="mx-auto flex size-full max-w-xl flex-col justify-center pt-(--screen-top) pr-[max(env(safe-area-inset-right),1.5rem)] pb-(--screen-bottom) pl-[max(env(safe-area-inset-left),1.5rem)]"
>
  <div {@attach fit} class={['flex flex-col gap-[calc(1.25rem*var(--fit,1))]', full && 'h-full']}>
    {@render children()}
    {#if home}
      <a
        href={resolve('/(home)')}
        class="self-start rounded-full bg-highlight px-6 py-3 font-display text-xl font-bold text-accent-foreground transition-transform active:scale-[0.98] motion-reduce:transition-none"
      >
        {home}
      </a>
    {/if}
  </div>
</div>
