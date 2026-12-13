<!-- Picks the block a scene is written for. -->
<script lang="ts">
  import Calculator from './Calculator.svelte'
  import Diagram from './Diagram.svelte'
  import Title from './Title.svelte'
  import type { Scene } from './types.ts'

  let { scene }: { scene: Scene } = $props()
</script>

{#if scene.type === 'title'}
  <Title text={scene.text} note={scene.note} home={scene.home} />
{:else if scene.type === 'calculator'}
  <Title text={scene.text} note={scene.note}>
    <Calculator quantities={scene.quantities} />
  </Title>
{:else}
  <Diagram diagram={scene.diagram} label={scene.label} steps={scene.steps} captions={scene.captions} />
{/if}
