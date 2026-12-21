<!-- Picks the block a scene is written for. -->
<script lang="ts">
  import Calculator from './Calculator.svelte'
  import Diagram from './Diagram.svelte'
  import Opening from './Opening.svelte'
  import Piece from './Piece.svelte'
  import Poster from './Poster.svelte'
  import Quiz from './Quiz.svelte'
  import Screen from './Screen.svelte'
  import Title from './Title.svelte'
  import type { Scene } from '#lib/content/schema.ts'

  let { scene }: { scene: Scene } = $props()
</script>

{#if scene.type === 'opening'}
  <Opening number={scene.number} title={scene.title} summary={scene.summary} />
{:else if scene.type === 'title'}
  <Title text={scene.text} formula={scene.formula} framed={scene.backdrop !== undefined} />
{:else if scene.type === 'poster'}
  <Poster lines={scene.lines} text={scene.text} image={scene.image} formula={scene.formula} />
{:else if scene.type === 'slide'}
  <Screen>
    {#each scene.pieces as piece, index (index)}
      <Piece {piece} />
    {/each}
  </Screen>
{:else if scene.type === 'calculator'}
  <Title text={scene.text} formula={scene.formula} framed={scene.backdrop !== undefined}>
    <Calculator quantities={scene.quantities} />
  </Title>
{:else if scene.type === 'quiz'}
  <Title text={scene.question} formula={scene.formula} framed={scene.backdrop !== undefined}>
    <Quiz choices={scene.choices} explanation={scene.explanation} />
  </Title>
{:else}
  <Diagram diagram={scene.diagram} label={scene.label} steps={scene.steps} />
{/if}
