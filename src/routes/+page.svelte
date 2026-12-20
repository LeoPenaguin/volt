<script lang="ts">
  import { resolve } from '$app/paths'
  import { COURSE_NAME } from '#lib/content/course.ts'
  import { NOTIONS } from '#lib/content/notions.ts'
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
          class="frame block h-full bg-card p-4 shadow-soft transition-transform hover:border-highlight active:scale-[0.98] motion-reduce:transition-none"
        >
          <h2 class="text-xl font-bold">{notion.title}</h2>
          <p class="mt-2">{notion.summary}</p>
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
