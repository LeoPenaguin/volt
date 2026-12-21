<!-- The lexicon: every glossary term, in alphabetical order, each with a link back to the scene that explains it. -->
<script lang="ts">
  import ArrowLeftIcon from '@lucide/svelte/icons/arrow-left'
  import ArrowRightIcon from '@lucide/svelte/icons/arrow-right'
  import { resolve } from '$app/paths'
  import { COURSE_NAME } from '#lib/content/course.ts'
  import { sortedTerms } from '#lib/content/glossary.ts'
</script>

<svelte:head>
  <title>{`Lexique · ${COURSE_NAME}`}</title>
</svelte:head>

<main
  data-flat
  class="mx-auto min-h-dvh max-w-3xl pt-[max(env(safe-area-inset-top),2rem)] pr-[max(env(safe-area-inset-right),1rem)] pb-[max(env(safe-area-inset-bottom),2rem)] pl-[max(env(safe-area-inset-left),1rem)] text-foreground"
>
  <a
    href={resolve('/(home)')}
    class="mb-8 inline-flex min-h-11 items-center gap-2 rounded-full border-3 border-foreground px-4 font-display font-bold active:scale-[0.98]"
  >
    <ArrowLeftIcon aria-hidden="true" />
    Accueil
  </a>
  <h1 class="mb-6 px-4 text-[2.75rem] leading-none font-bold sm:px-6">Lexique</h1>
  <dl class="divide-y divide-foreground/15 px-4 sm:px-6">
    {#each sortedTerms() as [id, term] (id)}
      <div {id} class="grid scroll-mt-8 grid-cols-[1fr_auto] items-center gap-x-3 py-3 sm:grid-cols-[11rem_1fr_auto]">
        <dt class="font-display font-bold">{term.label}</dt>
        <dd class="col-start-1 text-sm text-muted-foreground sm:col-start-2">{term.definition}</dd>
        {#if term.explained}
          <dd class="col-start-2 row-span-2 row-start-1 sm:col-start-3 sm:row-span-1">
            <a
              href={resolve(`/(home)/notion/[slug]#${term.explained.scene}`, { slug: term.explained.notion })}
              aria-label="Revoir l’explication"
              class="-mr-3 grid size-11 place-items-center rounded-full hover:bg-muted active:scale-[0.98]"
            >
              <ArrowRightIcon aria-hidden="true" class="size-5" />
            </a>
          </dd>
        {/if}
      </div>
    {/each}
  </dl>
</main>
