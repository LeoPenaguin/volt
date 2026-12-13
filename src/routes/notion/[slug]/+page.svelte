<script lang="ts">
  import Title from '#lib/blocks/Title.svelte'
  import type { Scene } from '#lib/blocks/types.ts'
  import Presentation from '#lib/engine/Presentation.svelte'
  import type { PageProps } from './$types'

  let { data }: PageProps = $props()
</script>

<svelte:head>
  <title>{`${data.notion.title} · Volt`}</title>
</svelte:head>

<Presentation title={data.notion.title} scenes={data.notion.scenes}>
  {#snippet scene(item: Scene)}
    <Title text={item.text} note={item.note} />
  {/snippet}
</Presentation>
