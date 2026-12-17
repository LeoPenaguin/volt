<script lang="ts">
  import SceneBlock from '#lib/blocks/SceneBlock.svelte'
  import type { Scene } from '#lib/blocks/types.ts'
  import Presentation from '#lib/engine/Presentation.svelte'
  import type { PageProps } from './$types'

  let { data }: PageProps = $props()
</script>

<svelte:head>
  <title>{`${data.notion.title} · Volt`}</title>
</svelte:head>

<!-- Keyed: moving to the next notion starts a fresh presentation, scrolled to the top. -->
{#key data.notion.slug}
  <Presentation title={data.notion.title} scenes={data.notion.scenes} next={data.next}>
    {#snippet scene(item: Scene)}
      <SceneBlock scene={item} />
    {/snippet}
  </Presentation>
{/key}
