<!-- Picks the block a scene is written for. -->
<script lang="ts">
  import Diagram from './Diagram.svelte'
  import Title from './Title.svelte'
  import type { Scene } from './types.ts'

  let { scene }: { scene: Scene } = $props()
</script>

{#if scene.type === 'title'}
  <Title text={scene.text} note={scene.note} />
{:else}
  <Diagram diagram={scene.diagram} label={scene.label} steps={scene.steps} captions={scene.captions} />
{/if}
