<!-- The screen a scene is given: its content centred, shrunk rather than overflow. full: the content takes the whole
     height, for a piece that fills the room left. -->
<script lang="ts">
  import type { Snippet } from 'svelte'
  import { fit } from '#lib/fit.ts'

  let { full = false, children }: { full?: boolean; children: Snippet } = $props()
</script>

<div
  class="mx-auto flex size-full max-w-xl flex-col justify-center pt-(--screen-top) pr-[max(env(safe-area-inset-right),1.5rem)] pb-(--screen-bottom) pl-[max(env(safe-area-inset-left),1.5rem)]"
>
  <div {@attach fit} class={['flex flex-col gap-[calc(1.25rem*var(--fit,1))]', full && 'h-full']}>
    {@render children()}
  </div>
</div>
