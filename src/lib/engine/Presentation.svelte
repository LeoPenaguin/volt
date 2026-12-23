<!-- Reader filling its box (a sheet over the home page): every notion one after the other in a single snapped scroll,
     so moving to the next or the previous notion is just one more scroll, like between scenes. Above, how far the
     notion on screen is read, and a cross to close. After the last notion, one more screen: the `end` snippet.
     Knows nothing about blocks: the caller renders each scene through the `scene` snippet. Behind the scenes, the grid
     of dots takes the backdrop of the scene on screen, and ripples where the reader taps. Between the notion `pauseAfter`
     names and the next one, the `pause` snippet may stop the reader on a card of its own. -->
<script
  lang="ts"
  generics="TScene extends { id: string; backdrop?: Backdrop }, TNotion extends { slug: string; title: string; color?: string; tone?: 'bright' | 'deep'; accent?: string; light?: string; scenes: TScene[] }"
>
  import ArrowUpIcon from '@lucide/svelte/icons/arrow-up'
  import XIcon from '@lucide/svelte/icons/x'
  import { tick, untrack, type Snippet } from 'svelte'
  import { prefersReducedMotion } from 'svelte/motion'
  import { resolve } from '$app/paths'
  import type { Backdrop, Burst } from '#lib/dotField.ts'
  import { feel } from '#lib/haptics.ts'
  import { observeMiddle } from '#lib/observeMiddle.ts'
  import { themeOf } from '#lib/theme.ts'
  import DotField from './DotField.svelte'
  import WaveProgress from './WaveProgress.svelte'

  // start: the notion the address names; onnotion: another notion now fills the screen; onclose: the cross is pressed;
  // subjectColors: the colours of the subjects backdrops name, as the course gives them.
  type Props = {
    pause?: Snippet
    pauseAfter?: string
    notions: TNotion[]
    start: string
    scene: Snippet<[TScene]>
    end: Snippet
    onnotion: (notion: TNotion) => void
    onclose: () => void
    subjectColors: Record<string, string>
  }

  let { notions, start, scene, end, onnotion, onclose, subjectColors, pause, pauseAfter }: Props = $props()
  // The prerendered page holds the start notion only, so it opens there; the others join once the page runs.
  let mounted = $state(false)
  const shown = $derived(mounted ? notions : notions.filter(({ slug }) => slug === start))
  const steps = $derived(shown.flatMap((notion) => notion.scenes.map((_, index) => ({ notion, index }))))
  const offsets = $derived(
    shown.map((_, position) => shown.slice(0, position).reduce((sum, { scenes }) => sum + scenes.length, 0)),
  )
  // Raw: a deep proxy would wrap the notion, and comparing it with the ones in `steps` would always differ.
  let current = $state.raw(untrack(() => ({ notion: shown[0], index: 0 })))
  const sections: (HTMLElement | null)[] = $state([])
  let container: HTMLElement
  let box: HTMLElement
  // Typed by hand: ESLint sees a Svelte component's exports as `any`.
  let field: { trigger: (burst: Burst, x: number, y: number) => void }

  function nextOf(notion: TNotion): TNotion | undefined {
    return notions.at(notions.indexOf(notion) + 1)
  }

  // The scene the address names, or else the notion at the same depth as before. Set outright, not shifted: some
  // browsers already keep what is on screen in place when content is added above (scroll anchoring).
  function place(scroller: HTMLElement, slug: string, inside: number) {
    const named = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)))
    const block = blocksOf(scroller)[shown.findIndex((notion) => notion.slug === slug)]
    // Instant: the scroller glides only for the way to the next notion.
    if (named) named.scrollIntoView({ behavior: 'instant' })
    else scroller.scrollTo({ top: block.offsetTop + inside, behavior: 'instant' })
  }

  // On the way to the next notion, the pause stops the reader first, when there is one: it follows its notion.
  function goOn(scroller: HTMLElement, position: number) {
    const following = blocksOf(scroller)[position].nextElementSibling as HTMLElement
    following.scrollIntoView({ block: following.dataset.pause === undefined ? 'start' : 'center' })
  }

  // Read from the page each time rather than bound: always in order, never emptied while the page is torn down.
  function blocksOf(scroller: HTMLElement): HTMLElement[] {
    return [...scroller.querySelectorAll<HTMLElement>(':scope > [data-notion]')]
  }

  // First run: the other notions join, above and below, before anything is painted. Then a link to another notion
  // brings it up. The notion on screen is followed only once in place, not while passing others on the way.
  let settled = $state(false)
  $effect(() => {
    const slug = start
    untrack(() => {
      // Captured now: bound elements turn null while the page is torn down.
      const scroller = container
      const inside = mounted ? 0 : container.scrollTop
      mounted = true
      void tick().then(() => {
        place(scroller, slug, inside)
        settled = true
      })
    })
  })

  $effect(() => {
    if (!settled) return
    return observeMiddle(sections, (index) => {
      const step = steps[index]
      if (step.notion === current.notion && step.index === current.index) return
      if (step.notion === current.notion) feel('tick')
      else {
        onnotion(step.notion)
        feel('boundary')
      }
      if (step.index === step.notion.scenes.length - 1) feel('done')
      current = step
    })
  })

  $effect(() => {
    const scroller = container
    // Decor only, on top of what the tap does: not a control, so no keyboard path is owed.
    const ripple = (event: MouseEvent) => {
      const { left, top } = box.getBoundingClientRect()
      field.trigger('ripple', event.clientX - left, event.clientY - top)
    }
    scroller.addEventListener('click', ripple)
    return () => {
      scroller.removeEventListener('click', ripple)
    }
  })

  // « La tension (volt) » reads « La tension » above its scenes.
  const shortTitle = $derived(current.notion.title.replace(/\s*\([^)]*\)$/, ''))
</script>

<div bind:this={box} class="absolute inset-0">
  <DotField
    bind:this={field}
    backdrop={current.notion.scenes[current.index].backdrop}
    {subjectColors}
    still={prefersReducedMotion.current}
  />
  <h1 class="sr-only">{current.notion.title}</h1>
  <p class="sr-only" aria-live="polite">
    {`Scène ${String(current.index + 1)} sur ${String(current.notion.scenes.length)}`}
  </p>

  <header
    data-flat={current.notion.color}
    style={themeOf(current.notion)}
    class="absolute inset-x-0 top-0 z-10 mx-auto flex max-w-xl flex-col gap-(--header-gap) pt-(--header-top) pr-[max(env(safe-area-inset-right),1.5rem)] pl-[max(env(safe-area-inset-left),1.5rem)] text-foreground"
  >
    <div class="flex h-11 items-center gap-3">
      <div class="min-w-0 flex-1">
        <WaveProgress position={current.index + 1} total={current.notion.scenes.length} />
      </div>
      <!-- A link until the page runs, so it leads home even before. -->
      <a
        href={resolve('/(home)')}
        onclick={(event) => {
          event.preventDefault()
          onclose()
        }}
        class="grid size-11 shrink-0 place-items-center rounded-full bg-foreground text-background"
        aria-label="Fermer le cours"
      >
        <XIcon aria-hidden="true" class="size-5" strokeWidth={3} />
      </a>
    </div>
    <!-- Said already by the heading and the live region above. -->
    <p aria-hidden="true" class="font-display text-[0.9375rem]/5 font-bold">
      {`${shortTitle} · ${String(current.index + 1)} sur ${String(current.notion.scenes.length)}`}
    </p>
  </header>

  <div
    bind:this={container}
    class="relative h-full snap-y snap-mandatory overflow-y-auto overscroll-none motion-safe:scroll-smooth"
  >
    {#each shown as notion, position (notion.slug)}
      {@const next = nextOf(notion)}
      {@const paused = next && pause && notion.slug === pauseAfter}
      <!-- A notion with a colour of its own covers the dots with it. Rounded at the top like the sheet: each one but
           the last runs on under the next by a radius, its colour showing in the corners. -->
      <div
        data-notion={notion.slug}
        data-flat={notion.color}
        style={themeOf(notion)}
        class={[
          'rounded-t-(--sheet-radius) text-foreground data-flat:bg-background',
          paused && 'rounded-b-(--sheet-radius)',
          next && !paused && '-mb-(--sheet-radius) pb-(--sheet-radius)',
        ]}
      >
        {#each notion.scenes as item, index (item.id)}
          <!-- One screen exactly, the line naming the next notion included: the scene gets the room left.
               A scene with snap points of its own (diagram steps) is as tall as they make it, and not a snap point
               itself: WebKit lets a snap area taller than the screen stop anywhere inside it, between the steps. -->
          <!-- snap-always: one swipe, however strong, moves one screen. -->
          {@const last = next && index === notion.scenes.length - 1}
          <section
            id={item.id}
            bind:this={sections[offsets[position] + index]}
            class="flex h-(--scene-height) snap-start snap-always flex-col has-[.snap-start]:h-auto has-[.snap-start]:snap-align-none"
          >
            <div class="min-h-0 flex-1">{@render scene(item)}</div>
            {#if last}
              <!-- In the colours of the next notion, the way there shows where it leads. -->
              <div class="flex justify-center px-6 pt-4 pb-(--screen-bottom)">
                <!-- A link until the page runs; then it scrolls up to the next notion, which follows in the address. -->
                <a
                  href={resolve('/(home)/notion/[slug]', { slug: next.slug })}
                  onclick={(event) => {
                    event.preventDefault()
                    goOn(container, position)
                  }}
                  data-flat={next.color}
                  style={themeOf(next)}
                  class="inline-flex min-h-11 items-center gap-2 rounded-full bg-background px-5 py-3 font-display text-lg font-bold text-balance text-foreground transition-transform active:scale-[0.98] motion-reduce:transition-none"
                >
                  <ArrowUpIcon aria-hidden="true" class="shrink-0" />
                  {`Cours suivant : ${next.title}`}
                </a>
              </div>
            {/if}
          </section>
        {/each}
        {#if !next}
          <section data-end class="h-(--scene-height) snap-start snap-always">{@render end()}</section>
        {/if}
      </div>
      {#if paused}
        <!-- Rounded at the bottom, the notion before shows above; the next one, rounded at the top, below. -->
        <div data-pause class="snap-center snap-always p-3">{@render pause()}</div>
      {/if}
    {/each}
  </div>
</div>
