<!-- Full-screen reader: every notion one after the other in a single snapped scroll, so moving to the next or the
     previous notion is just one more scroll, like between scenes. Thin progress bar for the notion on screen, exit link.
     Knows nothing about blocks: the caller renders each scene through the `scene` snippet. Behind the scenes, the grid
     of dots takes the backdrop of the scene on screen, and ripples where the reader taps. -->
<script
  lang="ts"
  generics="TScene extends { id: string; backdrop?: Backdrop }, TNotion extends { slug: string; title: string; color?: string; tone?: 'bright' | 'deep'; accent?: string; scenes: TScene[] }"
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

  // start: the notion the address names; onnotion: another notion now fills the screen; subjectColors: the colours of
  // the subjects backdrops name, as the course gives them.
  type Props = {
    notions: TNotion[]
    start: string
    scene: Snippet<[TScene]>
    onnotion: (notion: TNotion) => void
    subjectColors: Record<string, string>
  }

  let { notions, start, scene, onnotion, subjectColors }: Props = $props()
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
  // Typed by hand: ESLint sees a Svelte component's exports as `any`.
  let field: { trigger: (burst: Burst, x: number, y: number) => void }
  let track: HTMLElement
  let bar: HTMLElement
  // Captured once mounted: bound elements turn null while the page is torn down, and a last scroll event may follow.
  type View = { scroller: HTMLElement; track: HTMLElement; bar: HTMLElement }

  function nextOf(notion: TNotion): TNotion | undefined {
    return notions.at(notions.indexOf(notion) + 1)
  }

  // The scene the address names, or else the notion at the same depth as before. Set outright, not shifted: some
  // browsers already keep what is on screen in place when content is added above (scroll anchoring).
  function place(view: View, slug: string, inside: number) {
    const { scroller } = view
    const named = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)))
    const above = blocksOf(scroller).slice(
      0,
      shown.findIndex((notion) => notion.slug === slug),
    )
    if (named) named.scrollIntoView()
    else scroller.scrollTop = above.reduce((sum, block) => sum + block.offsetHeight, inside)
    showProgress(view)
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
      const view = { scroller: container, track, bar }
      const inside = mounted ? 0 : container.scrollTop
      mounted = true
      void tick().then(() => {
        place(view, slug, inside)
        settled = true
      })
    })
  })

  $effect(() => {
    if (!settled) return
    return observeMiddle(sections, (index) => {
      const step = steps[index]
      if (step.notion !== current.notion) {
        onnotion(step.notion)
        feel('boundary')
      } else if (step.index !== current.index) feel('tick')
      current = step
    })
  })

  $effect(() => {
    const view = { scroller: container, track, bar }
    // Felt once when the notion is read to its end, again only after leaving its end.
    let finished = false
    const show = () => {
      const full = showProgress(view) === 1
      if (full && !finished) feel('done')
      finished = full
    }
    // Decor only, on top of what the tap does: not a control, so no keyboard path is owed.
    const ripple = (event: MouseEvent) => {
      field.trigger('ripple', event.clientX, event.clientY)
    }
    container.addEventListener('scroll', show, { passive: true })
    container.addEventListener('click', ripple)
    return () => {
      view.scroller.removeEventListener('scroll', show)
      view.scroller.removeEventListener('click', ripple)
    }
  })

  // Progress of the notion crossing the middle of the screen, steps of a tall scene included. Written straight to the
  // elements: scroll events fire every frame and must not go through reactive state.
  function showProgress(view: View): number {
    const { scroller } = view
    const middle = scroller.scrollTop + scroller.clientHeight / 2
    const block = blocksOf(scroller).reduce((found, candidate) => (candidate.offsetTop <= middle ? candidate : found))
    const span = Math.max(block.offsetHeight - scroller.clientHeight, 1)
    const ratio = Math.min(Math.max((scroller.scrollTop - block.offsetTop) / span, 0), 1)
    view.bar.style.transform = `scaleX(${String(ratio)})`
    view.track.setAttribute('aria-valuenow', String(Math.round(ratio * 100)))
    return ratio
  }
</script>

<div class="fixed inset-0">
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
    class="absolute inset-x-0 top-0 z-10 flex text-foreground items-center gap-3 pt-[max(env(safe-area-inset-top),0.75rem)] pr-[max(env(safe-area-inset-right),1rem)] pl-[max(env(safe-area-inset-left),1rem)]"
  >
    <div
      bind:this={track}
      class="h-1.5 flex-1 overflow-hidden rounded-full bg-muted"
      role="progressbar"
      aria-label="Progression"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
    >
      <div
        bind:this={bar}
        class="h-full origin-left rounded-full bg-foreground transition-transform duration-300 ease-out motion-reduce:transition-none"
        style:transform="scaleX(0)"
      ></div>
    </div>
    <a
      href={resolve('/')}
      class="grid size-11 place-items-center rounded-full border bg-card"
      aria-label="Quitter la présentation"
    >
      <XIcon aria-hidden="true" />
    </a>
  </header>

  <main bind:this={container} class="relative h-dvh snap-y snap-mandatory overflow-y-auto">
    {#each shown as notion, position (notion.slug)}
      {@const next = nextOf(notion)}
      <!-- A notion with a colour of its own covers the dots with it. -->
      <div
        data-notion={notion.slug}
        data-flat={notion.color}
        style={themeOf(notion)}
        class="text-foreground data-flat:bg-background"
      >
        {#each notion.scenes as item, index (item.id)}
          <!-- One screen exactly, the line naming the next notion included: the scene gets the room left.
               A scene with snap points of its own (diagram steps) is as tall as they make it, and not a snap point
               itself: WebKit lets a snap area taller than the screen stop anywhere inside it, between the steps. -->
          {@const last = next && index === notion.scenes.length - 1}
          <section
            id={item.id}
            bind:this={sections[offsets[position] + index]}
            class="flex h-dvh snap-start flex-col has-[.snap-start]:h-auto has-[.snap-start]:snap-align-none"
          >
            <div class="min-h-0 flex-1">{@render scene(item)}</div>
            {#if last}
              <a
                data-next
                href={resolve('/notion/[slug]', { slug: next.slug })}
                class="flex items-center justify-center gap-2 bg-background px-6 pt-4 pb-[max(env(safe-area-inset-bottom),1.5rem)] font-display text-lg font-bold"
              >
                <ArrowUpIcon aria-hidden="true" />
                {`Cours suivant : ${next.title}`}
              </a>
            {/if}
          </section>
        {/each}
      </div>
    {/each}
  </main>
</div>
