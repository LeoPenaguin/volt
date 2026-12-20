<script lang="ts">
  import { resolve } from '$app/paths'
  import Cover from '#lib/blocks/Cover.svelte'
  import { COURSE_NAME } from '#lib/content/course.ts'
  import { NOTIONS } from '#lib/content/notions.ts'
  import { readingMinutes, screenCount } from '#lib/content/readingTime.ts'
</script>

<svelte:head>
  <title>{`Accueil · ${COURSE_NAME}`}</title>
</svelte:head>

<main
  class="mx-auto min-h-dvh max-w-3xl pt-[max(env(safe-area-inset-top),2rem)] pr-[max(env(safe-area-inset-right),1.5rem)] pb-[max(env(safe-area-inset-bottom),2rem)] pl-[max(env(safe-area-inset-left),1.5rem)]"
>
  <h1 class="mb-8 text-7xl font-extrabold">{COURSE_NAME}</h1>
  <ul class="grid gap-4 sm:grid-cols-2">
    {#each NOTIONS as notion (notion.slug)}
      <li>
        <a
          href={resolve('/notion/[slug]', { slug: notion.slug })}
          class="frame flex h-full flex-col overflow-hidden bg-card shadow-soft transition-transform hover:border-highlight active:scale-[0.98] motion-reduce:transition-none"
        >
          <Cover {notion} />
          <div class="flex flex-1 flex-col gap-2 border-t p-4">
            <h2 class="text-xl font-bold">{notion.title}</h2>
            <p>{notion.summary}</p>
            <p class="mt-auto pt-2 text-sm text-muted-foreground">
              {`${String(screenCount(notion))} écrans · environ ${String(readingMinutes(notion))} min`}
            </p>
          </div>
        </a>
      </li>
    {/each}
  </ul>
  <h2 class="mt-12 mb-4 text-3xl font-extrabold">Référence</h2>
  <a
    href={resolve('/reference/lexique')}
    class="frame block bg-card p-4 shadow-soft transition-transform hover:border-highlight active:scale-[0.98] motion-reduce:transition-none sm:w-1/2"
  >
    <span class="block text-xl font-bold">Lexique</span>
    <span class="mt-2 block">Tous les mots expliqués, de A à Z.</span>
  </a>
</main>
