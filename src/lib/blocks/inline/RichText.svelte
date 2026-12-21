<!-- Renders a scene text with its inline components (glossary terms, highlights, bold and italic, values). -->
<script lang="ts">
  import { groupUnbroken, parseRichText, type Segment } from '#lib/richText.ts'
  import TermLink from './TermLink.svelte'
  import Value from './Value.svelte'

  let { text }: { text: string } = $props()
  const groups = $derived(groupUnbroken(parseRichText(text)))
</script>

{#snippet inline(segment: Segment)}
  {#if segment.type === 'text'}
    {segment.text}
  {:else if segment.type === 'term'}
    <TermLink term={segment.term} label={segment.label} />
  {:else if segment.type === 'emphasis'}
    <svelte:element this={segment.tag}>{segment.text}</svelte:element>
  {:else}
    <Value amount={segment.amount} unit={segment.unit} />
  {/if}
{/snippet}

{#each groups as group, index (index)}
  {#if group.length > 1}
    <span class="whitespace-nowrap">
      {#each group as segment, i (i)}{@render inline(segment)}{/each}
    </span>
  {:else}
    {@render inline(group[0])}
  {/if}
{/each}
