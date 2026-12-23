<!-- The heart of the calls for donations, filled. Decorative: the words next to it say it all. -->
<script lang="ts">
  import HeartIcon from '@lucide/svelte/icons/heart'

  let { class: className }: { class?: string } = $props()
</script>

<HeartIcon aria-hidden="true" fill="currentColor" class={className} />
