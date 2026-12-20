<!-- Renders a scene text with its inline components (glossary terms, highlights, bold and italic, values, links to a scene). -->
<script lang="ts">
  import { resolve } from '$app/paths'
  import { parseRichText } from '#lib/richText.ts'
  import TermLink from './TermLink.svelte'
  import Value from './Value.svelte'

  let { text }: { text: string } = $props()
  const segments = $derived(parseRichText(text))
</script>

{#each segments as segment, index (index)}
  {#if segment.type === 'text'}
    {segment.text}
  {:else if segment.type === 'term'}
    <TermLink term={segment.term} label={segment.label} />
  {:else if segment.type === 'emphasis'}
    <svelte:element this={segment.tag}>{segment.text}</svelte:element>
  {:else if segment.type === 'value'}
    <Value amount={segment.amount} unit={segment.unit} />
  {:else}
    <a
      href={resolve(`/notion/[slug]#${segment.scene}`, { slug: segment.notion })}
      class="underline decoration-2 underline-offset-4 hover:bg-highlight hover:text-accent-foreground"
    >
      {segment.label}
    </a>
  {/if}
{/each}
