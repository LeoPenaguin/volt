<!-- The screen a scene is given: its content centred, shrunk rather than overflow, with an optional link back to the
     notion grid at the end. -->
<script lang="ts">
  import type { Snippet } from 'svelte'
  import { resolve } from '$app/paths'
  import { fit } from '#lib/fit.ts'

  let { home, children }: { home?: string; children: Snippet } = $props()
</script>

<!-- The top padding keeps clear of the progress bar and exit button. -->
<div
  class="mx-auto flex size-full max-w-xl flex-col justify-center pt-[calc(max(env(safe-area-inset-top),0.75rem)+3.75rem)] pr-[max(env(safe-area-inset-right),1.5rem)] pb-[max(env(safe-area-inset-bottom),1.5rem)] pl-[max(env(safe-area-inset-left),1.5rem)]"
>
  <div {@attach fit} class="flex flex-col gap-6">
    {@render children()}
    {#if home}
      <a
        href={resolve('/')}
        class="self-start rounded-full bg-highlight px-6 py-3 font-display text-xl font-bold text-accent-foreground transition-transform active:scale-[0.98] motion-reduce:transition-none"
      >
        {home}
      </a>
    {/if}
  </div>
</div>
