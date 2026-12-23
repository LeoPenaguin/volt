<!-- The app's name after its mark, the signature shape in the text colour. Sized by the font size around it. -->
<script lang="ts">
  import VoltShape from './VoltShape.svelte'

  let { name }: { name: string } = $props()
</script>

<span class="inline-flex items-center gap-[0.3em]">
  <VoltShape class="size-[1.1em]" fill="fill-current" />
  {name}
</span>
