<script lang="ts">
  import { onMount } from 'svelte'
  import { prefersReducedMotion } from 'svelte/motion'
  import { afterNavigate, goto } from '$app/navigation'
  import { resolve } from '$app/paths'
  import { navigating } from '$app/state'
  import RichText from '#lib/blocks/inline/RichText.svelte'
  import SceneBlock from '#lib/blocks/SceneBlock.svelte'
  import Screen from '#lib/blocks/Screen.svelte'
  import Brand from '#lib/components/Brand.svelte'
  import DonationCard from '#lib/components/DonationCard.svelte'
  import Sheet from '#lib/components/Sheet.svelte'
  import { COURSE_END, COURSE_NAME, SUBJECT_COLORS } from '#lib/content/course.ts'
  import type { Scene } from '#lib/content/schema.ts'
  import { NOTIONS, type Notion } from '#lib/content/notions.ts'
  import { cardDue, DONATIONS_ENABLED } from '#lib/donation.ts'
  import Presentation from '#lib/engine/Presentation.svelte'
  import { themeOf } from '#lib/theme.ts'
  import type { PageProps } from './$types'

  let { data }: PageProps = $props()
  // The notion on screen: the one the address names, until the reader scrolls into another.
  let shown = $derived(data.notion)

  // The address follows, without a navigation: a reload or a shared link opens the notion being read. Left alone when
  // a link already named it, so the scene it points to stays in the address.
  function show(notion: Notion) {
    shown = notion
    const address = resolve('/(home)/notion/[slug]', { slug: notion.slug })
    if (location.pathname !== address) void goto(address, { state: {}, shallow: true, replace: true })
  }

  // The call for donations, once a day at most, after the notion opened: below it, so nothing on screen moves.
  let pauseAfter = $state<string>()
  onMount(() => {
    if (DONATIONS_ENABLED && cardDue()) pauseAfter = data.notion.slug
  })

  // Brought up by a navigation, it rises; the page opening on it finds it drawn already.
  const rise = navigating.type !== null

  // Opened from the home page, closing goes back in history, as the system Back does. Opened from a link, the home
  // page takes the place of the course. Neither moves the home page underneath.
  let fromHome = false
  afterNavigate(({ from }) => {
    if (from?.route.id === '/(home)') fromHome = true
  })

  function close() {
    if (fromHome) history.back()
    else void goto(resolve('/(home)'), { replace: true, reset: false })
  }
</script>

<svelte:head>
  <title>{`${shown.title} · ${COURSE_NAME}`}</title>
</svelte:head>

<!-- Links inside (the next course, back to the notions) neither scroll the home page nor pile up in history. -->
<Sheet
  label={shown.title}
  {rise}
  still={prefersReducedMotion.current}
  onclose={close}
  data-flat={shown.color}
  style={themeOf(shown)}
  data-sveltekit-reset={false}
  data-sveltekit-replacestate
>
  {#snippet above()}
    <!-- Where the home page has its name, smaller. -->
    <p
      class="mx-auto max-w-3xl pt-[max(env(safe-area-inset-top),2rem)] pr-[max(env(safe-area-inset-right),1rem)] pl-[max(env(safe-area-inset-left),1rem)] text-foreground"
    >
      <span class="block px-4 font-display text-xl/5 font-bold sm:px-6"><Brand name={COURSE_NAME} /></span>
    </p>
  {/snippet}
  <Presentation
    notions={NOTIONS}
    start={data.notion.slug}
    onnotion={show}
    onclose={close}
    subjectColors={SUBJECT_COLORS}
    {pauseAfter}
  >
    {#snippet pause()}
      <DonationCard />
    {/snippet}
    {#snippet scene(item: Scene)}
      <SceneBlock scene={item} />
    {/snippet}
    {#snippet end()}
      <Screen>
        <h2 class="font-display text-[calc(2.5rem*var(--fit,1))] leading-[1.1] font-extrabold text-balance">
          {COURSE_END.title}
        </h2>
        <p class="text-[calc(1.25rem*var(--fit,1))] leading-snug"><RichText text={COURSE_END.text} /></p>
        <button
          type="button"
          onclick={close}
          class="min-h-11 self-start rounded-full bg-highlight px-6 py-3 font-display text-xl font-bold text-accent-foreground transition-transform active:scale-[0.98] motion-reduce:transition-none"
        >
          Revenir à l’accueil
        </button>
      </Screen>
    {/snippet}
  </Presentation>
</Sheet>
