<!-- The lexicon: every glossary term, in alphabetical order, each with the courses it appears in, named and in their
     colours, so the way there is known before it is taken. -->
<script lang="ts">
  import ArrowLeftIcon from '@lucide/svelte/icons/arrow-left'
  import ArrowRightIcon from '@lucide/svelte/icons/arrow-right'
  import { resolve } from '$app/paths'
  import { COURSE_NAME } from '#lib/content/course.ts'
  import { coursesOf, sortedTerms } from '#lib/content/glossary.ts'
  import { themeOf } from '#lib/theme.ts'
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
      {@const courses = coursesOf(id)}
      <div {id} class="flex scroll-mt-8 flex-col gap-1 py-3 sm:grid sm:grid-cols-[11rem_1fr] sm:gap-x-3">
        <dt class="font-display font-bold">{term.label}</dt>
        <dd class="text-sm text-muted-foreground">{term.definition}</dd>
        {#if courses.length > 0}
          <dd class="mt-2 sm:col-start-2">
            <ul class="flex flex-wrap gap-2" aria-label="Dans les cours">
              {#each courses as { notion, scene } (notion.slug)}
                <li>
                  <a
                    href={resolve(`/(home)/notion/[slug]#${scene}`, { slug: notion.slug })}
                    data-flat={notion.color}
                    style={themeOf(notion)}
                    class="inline-flex min-h-11 items-center gap-2 rounded-full bg-background py-2 pr-3 pl-4 text-sm font-bold text-foreground active:scale-[0.98]"
                  >
                    <span>{notion.title}</span>
                    <ArrowRightIcon aria-hidden="true" class="size-4 shrink-0" />
                  </a>
                </li>
              {/each}
            </ul>
          </dd>
        {/if}
      </div>
    {/each}
  </dl>
</main>
