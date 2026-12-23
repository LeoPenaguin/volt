<!-- The home page. A course opens in a sheet over it (the notion route, inside this layout): the home page stays
     mounted underneath, where it was scrolled, darkened by the sheet's veil and out of reach until the sheet closes. -->
<script lang="ts">
  import { onMount, tick } from 'svelte'
  import { afterNavigate } from '$app/navigation'
  import { resolve } from '$app/paths'
  import { page } from '$app/state'
  import Cover from '#lib/blocks/Cover.svelte'
  import Brand from '#lib/components/Brand.svelte'
  import DonationBanner from '#lib/components/DonationBanner.svelte'
  import DonationLink from '#lib/components/DonationLink.svelte'
  import { COURSE_NAME } from '#lib/content/course.ts'
  import { NOTIONS } from '#lib/content/notions.ts'
  import { bannerHidden, DONATIONS_ENABLED, hideBanner, lastOfRow } from '#lib/donation.ts'
  import { themeOf } from '#lib/theme.ts'
  import { readingMinutes } from '#lib/content/readingTime.ts'
  import type { LayoutProps } from './$types'

  let { children }: LayoutProps = $props()

  const open = $derived(page.route.id === '/(home)/notion/[slug]')
  // The tile a course was opened from: the focus goes back to it when the sheet closes. Opened from a link, the tile
  // of the course closed.
  let opener = ''
  afterNavigate(({ from }) => {
    if (open || from?.route.id !== '/(home)/notion/[slug]') return
    document.querySelector<HTMLElement>(`a[href="${opener || from.url.pathname}"]`)?.focus({ preventScroll: true })
  })

  // The call for donations after the second row of tiles, drawn by the prerender, gone once read hidden.
  const BANNER_AFTER = lastOfRow(NOTIONS, 2)
  let banner = $state(DONATIONS_ENABLED)
  onMount(() => {
    banner &&= !bannerHidden()
  })

  // The focus, left on a cross that is gone, moves on to the tile that followed.
  async function hide() {
    hideBanner()
    banner = false
    await tick()
    document.querySelectorAll<HTMLElement>('main li > a')[BANNER_AFTER + 1].focus()
  }
</script>

<main
  inert={open}
  class="mx-auto min-h-dvh max-w-3xl pt-[max(env(safe-area-inset-top),2rem)] pr-[max(env(safe-area-inset-right),1rem)] pb-[max(env(safe-area-inset-bottom),2rem)] pl-[max(env(safe-area-inset-left),1rem)] text-foreground"
  data-flat
>
  <div class="mb-5 flex items-center justify-between gap-3 px-4 sm:px-6">
    <h1 class="font-display text-[2rem]/8 font-bold"><Brand name={COURSE_NAME} /></h1>
    {#if DONATIONS_ENABLED}
      <DonationLink light />
    {/if}
  </div>
  <ul class="grid grid-cols-2 gap-3 sm:gap-5" data-sveltekit-reset="false">
    {#each NOTIONS as notion, index (notion.slug)}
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
      {#if banner && index === BANNER_AFTER}
        <li class="col-span-2"><DonationBanner onhide={hide} /></li>
      {/if}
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

{@render children()}
