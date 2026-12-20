<!-- The lexicon: every glossary term, in alphabetical order, each with a link back to the scene that explains it. -->
<script lang="ts">
  import ArrowLeftIcon from '@lucide/svelte/icons/arrow-left'
  import { resolve } from '$app/paths'
  import { COURSE_NAME } from '#lib/content/course.ts'
  import { sortedTerms } from '#lib/content/glossary.ts'
</script>

<svelte:head>
  <title>{`Lexique · ${COURSE_NAME}`}</title>
</svelte:head>

<main
  class="mx-auto min-h-dvh max-w-3xl pt-[max(env(safe-area-inset-top),2rem)] pr-[max(env(safe-area-inset-right),1.5rem)] pb-[max(env(safe-area-inset-bottom),2rem)] pl-[max(env(safe-area-inset-left),1.5rem)]"
>
  <a
    href={resolve('/')}
    class="mb-8 inline-flex items-center gap-2 rounded-full border px-4 py-2 font-bold hover:border-foreground active:scale-[0.98]"
  >
    <ArrowLeftIcon aria-hidden="true" />
    Accueil
  </a>
  <h1 class="mb-8 text-6xl font-extrabold">Lexique</h1>
  <dl class="grid gap-4">
    {#each sortedTerms() as [id, term] (id)}
      <div {id} class="frame scroll-mt-8 bg-card p-4 shadow-soft">
        <dt class="font-display text-2xl font-extrabold">{term.label}</dt>
        <dd class="mt-2">{term.definition}</dd>
        {#if term.explained}
          <dd class="mt-3">
            <a
              href={resolve(`/notion/[slug]#${term.explained.scene}`, { slug: term.explained.notion })}
              class="font-bold underline decoration-highlight decoration-4 underline-offset-4 hover:bg-highlight hover:text-accent-foreground"
            >
              Revoir l’explication
            </a>
          </dd>
        {/if}
      </div>
    {/each}
  </dl>
</main>
