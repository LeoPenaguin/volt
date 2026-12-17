<!-- Picks the block a scene is written for. -->
<script lang="ts">
  import Calculator from './Calculator.svelte'
  import Diagram from './Diagram.svelte'
  import Title from './Title.svelte'
  import type { Scene } from '#lib/content/schema.ts'

  let { scene }: { scene: Scene } = $props()
</script>

{#if scene.type === 'title'}
  <Title text={scene.text} note={scene.note} home={scene.home} framed={scene.backdrop !== undefined} />
{:else if scene.type === 'calculator'}
  <Title text={scene.text} note={scene.note} framed={scene.backdrop !== undefined}>
    <Calculator quantities={scene.quantities} />
  </Title>
{:else}
  <Diagram diagram={scene.diagram} label={scene.label} steps={scene.steps} />
{/if}
