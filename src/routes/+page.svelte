<script lang="ts">
  import { resolve } from '$app/paths'
  import Cover from '#lib/blocks/Cover.svelte'
  import { COURSE_NAME } from '#lib/content/course.ts'
  import { NOTIONS } from '#lib/content/notions.ts'
  import { themeOf } from '#lib/theme.ts'
  import { readingMinutes } from '#lib/content/readingTime.ts'
</script>

<svelte:head>
  <title>{`Accueil · ${COURSE_NAME}`}</title>
</svelte:head>

<main
  data-flat
  class="mx-auto min-h-dvh max-w-3xl pt-[max(env(safe-area-inset-top),2rem)] pr-[max(env(safe-area-inset-right),1rem)] pb-[max(env(safe-area-inset-bottom),2rem)] pl-[max(env(safe-area-inset-left),1rem)] text-foreground"
>
  <h1 class="mb-6 px-4 text-[2.75rem] leading-none font-bold sm:px-6">{COURSE_NAME}</h1>
  <ul class="grid grid-cols-2 gap-3 sm:gap-5">
    {#each NOTIONS as notion (notion.slug)}
      <li class={{ 'col-span-2': notion.apart }}>
        <a
          href={resolve('/notion/[slug]', { slug: notion.slug })}
          data-flat={notion.color}
          style={themeOf(notion)}
          class={[
            'pebble flex h-full gap-2 overflow-hidden bg-background p-4 text-foreground transition-transform active:scale-[0.98] motion-reduce:transition-none sm:p-6',
            notion.apart ? 'items-center gap-4 sm:gap-6' : 'flex-col',
          ]}
        >
          <Cover cover={notion.cover} number={notion.number} />
          <div class="flex flex-1 flex-col gap-2">
            <h2 class="mt-1 text-lg/tight font-bold text-balance sm:text-2xl">{notion.title}</h2>
            <!-- On a phone, only a wide card has room for it; the title page says it anyway. -->
            <p class={{ 'hidden sm:block': !notion.apart }}>{notion.summary}</p>
            <p class={['pt-1 text-sm font-medium', !notion.apart && 'mt-auto']}>
              {`Environ\u00a0${String(readingMinutes(notion))}\u00a0min`}
            </p>
          </div>
        </a>
      </li>
    {/each}
  </ul>
  <h2 class="mt-10 mb-4 px-4 text-2xl font-bold sm:px-6">Référence</h2>
  <a
    href={resolve('/reference/lexique')}
    class="frame block bg-card p-4 transition-transform active:scale-[0.98] motion-reduce:transition-none sm:p-6"
  >
    <span class="block font-display text-lg/tight font-bold sm:text-2xl">Lexique</span>
    <span class="mt-1 block">Tous les mots expliqués, de A à Z.</span>
  </a>
</main>
