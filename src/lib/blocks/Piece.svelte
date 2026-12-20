<!-- One piece of a slide: a heading or a paragraph straight on the backdrop, a card grouping some, a side note, the
     answers to a question or a calculator. Sizes follow --fit, so a full screen shrinks rather than overflow. -->
<script lang="ts">
  import Calculator from './Calculator.svelte'
  import RichText from './inline/RichText.svelte'
  import Piece from './Piece.svelte'
  import Quiz from './Quiz.svelte'
  import SideNote from './SideNote.svelte'
  import type { Piece as Content, TextSize } from '#lib/content/schema.ts'

  let { piece }: { piece: Content } = $props()

  const HEADING_SIZES: Record<TextSize, string> = {
    s: 'text-[calc(var(--text-xl)*var(--fit,1))] leading-(--text-xl--line-height)',
    m: 'text-[calc(var(--text-2xl)*var(--fit,1))] leading-(--text-2xl--line-height)',
    l: 'text-[calc(var(--text-4xl)*var(--fit,1))] leading-(--text-4xl--line-height)',
    xl: 'text-[calc(var(--text-6xl)*var(--fit,1))] leading-(--text-6xl--line-height)',
  }
  const TEXT_SIZES: Record<TextSize, string> = {
    s: 'text-[calc(var(--text-base)*var(--fit,1))] leading-(--text-base--line-height)',
    m: 'text-[calc(var(--text-xl)*var(--fit,1))] leading-(--text-xl--line-height)',
    l: 'text-[calc(var(--text-2xl)*var(--fit,1))] leading-(--text-2xl--line-height)',
    xl: 'text-[calc(var(--text-4xl)*var(--fit,1))] leading-(--text-4xl--line-height)',
  }
</script>

{#if piece.kind === 'heading'}
  <h2 class={['font-display font-extrabold text-balance whitespace-pre-line', HEADING_SIZES[piece.size ?? 'l']]}>
    <RichText text={piece.text} />
  </h2>
{:else if piece.kind === 'text'}
  <p class={['whitespace-pre-line', TEXT_SIZES[piece.size ?? 'm']]}><RichText text={piece.text} /></p>
{:else if piece.kind === 'card'}
  <div class="frame flex flex-col gap-4 bg-card p-5 shadow-soft">
    {#each piece.pieces as inner, index (index)}
      <Piece piece={inner} />
    {/each}
  </div>
{:else if piece.kind === 'note'}
  <SideNote label={piece.label} text={piece.text} />
{:else if piece.kind === 'quiz'}
  <Quiz choices={piece.choices} explanation={piece.explanation} />
{:else}
  <Calculator quantities={piece.quantities} />
{/if}
