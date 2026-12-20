<script lang="ts">
  import { goto } from '$app/navigation'
  import { resolve } from '$app/paths'
  import SceneBlock from '#lib/blocks/SceneBlock.svelte'
  import { COURSE_NAME, SUBJECT_COLORS } from '#lib/content/course.ts'
  import type { Scene } from '#lib/content/schema.ts'
  import { NOTIONS, type Notion } from '#lib/content/notions.ts'
  import Presentation from '#lib/engine/Presentation.svelte'
  import type { PageProps } from './$types'

  let { data }: PageProps = $props()
  // The notion on screen: the one the address names, until the reader scrolls into another.
  let shown = $derived(data.notion)

  // The address follows, without a navigation: a reload or a shared link opens the notion being read. Left alone when
  // a link already named it, so the scene it points to stays in the address.
  function show(notion: Notion) {
    shown = notion
    const address = resolve('/notion/[slug]', { slug: notion.slug })
    if (location.pathname !== address) void goto(address, { state: {}, shallow: true, replace: true })
  }
</script>

<svelte:head>
  <title>{`${shown.title} · ${COURSE_NAME}`}</title>
</svelte:head>

<Presentation notions={NOTIONS} start={data.notion.slug} onnotion={show} subjectColors={SUBJECT_COLORS}>
  {#snippet scene(item: Scene)}
    <SceneBlock scene={item} />
  {/snippet}
</Presentation>
