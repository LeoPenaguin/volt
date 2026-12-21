<!-- The home page. A course opens in a sheet over it (the notion route, inside this layout): the home page stays
     mounted underneath, where it was scrolled, darkened by a veil and out of reach until the sheet closes. -->
<script lang="ts">
  import { fade } from 'svelte/transition'
  import { afterNavigate } from '$app/navigation'
  import { resolve } from '$app/paths'
  import { navigating, page } from '$app/state'
  import Cover from '#lib/blocks/Cover.svelte'
  import { COURSE_NAME } from '#lib/content/course.ts'
  import { NOTIONS } from '#lib/content/notions.ts'
  import { themeOf } from '#lib/theme.ts'
  import { readingMinutes } from '#lib/content/readingTime.ts'
  import type { LayoutProps } from './$types'

  let { children }: LayoutProps = $props()

  // Shared by the page and the copy of its title kept above the veil, so the two lie on each other.
  const FRAME =
    'mx-auto max-w-3xl pt-[max(env(safe-area-inset-top),2rem)] pr-[max(env(safe-area-inset-right),1rem)] pl-[max(env(safe-area-inset-left),1rem)]'
  const TITLE = 'px-4 text-[2.75rem] leading-none font-bold sm:px-6'

  const VEIL_MS = 400 // as long as the sheet takes to rise

  const open = $derived(page.route.id === '/(home)/notion/[slug]')
  // The tile a course was opened from: the focus goes back to it when the sheet closes. Opened from a link, the tile
  // of the course closed.
  let opener = ''
  afterNavigate(({ from }) => {
    if (open || from?.route.id !== '/(home)/notion/[slug]') return
    document.querySelector<HTMLElement>(`a[href="${opener || from.url.pathname}"]`)?.focus({ preventScroll: true })
  })
</script>

<main inert={open} class={[FRAME, 'min-h-dvh pb-[max(env(safe-area-inset-bottom),2rem)] text-foreground']} data-flat>
  <h1 class={['mb-6', TITLE]}>{COURSE_NAME}</h1>
  <ul class="grid grid-cols-2 gap-3 sm:gap-5" data-sveltekit-reset="false">
    {#each NOTIONS as notion (notion.slug)}
      {@const href = resolve('/(home)/notion/[slug]', { slug: notion.slug })}
      <li class={{ 'col-span-2': notion.apart }}>
        <a
          {href}
          onclick={() => (opener = href)}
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

{#if open}
  <!-- A flat veil, no blur. The title stays above it, wherever the page is scrolled. Already there when the page
       opens on a course. -->
  <div
    aria-hidden="true"
    class="fixed inset-0 z-40 bg-veil text-foreground"
    transition:fade|global={{ duration: navigating.type ? VEIL_MS : 0 }}
  >
    <p class={[FRAME, TITLE]}>{COURSE_NAME}</p>
  </div>
{/if}

{@render children()}
