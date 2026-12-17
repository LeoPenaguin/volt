import { createRawSnippet } from 'svelte'
import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test, vi } from 'vitest'
import Presentation from './Presentation.svelte'

type TestNotion = { slug: string; title: string; scenes: { id: string }[] }

const NOTIONS: TestNotion[] = [
  { slug: 'one', title: 'Notion one', scenes: [{ id: 'first' }, { id: 'second' }, { id: 'third' }] },
  { slug: 'two', title: 'Notion two', scenes: [{ id: 'fourth' }, { id: 'fifth' }] },
]

const scene = createRawSnippet((item: () => { id: string }) => ({
  render: () => `<p style="height: 100dvh">${item().id} scene</p>`,
}))

async function renderPresentation(start = 'one', onnotion = vi.fn()) {
  const screen = await render(Presentation, { props: { notions: NOTIONS, start, scene, onnotion } })
  await expect.element(page.getByText('fourth scene')).toBeInTheDocument()
  return { screen, main: screen.container.querySelector('main')!, onnotion }
}

function sectionOf(container: HTMLElement, id: string): HTMLElement {
  return container.querySelector<HTMLElement>(`section#${id}`)!
}

const progress = () => page.getByRole('progressbar', { name: 'Progression' })

test('renders every scene of every notion with its id as anchor', async () => {
  const { screen } = await renderPresentation()
  await expect.element(page.getByText('second scene')).toBeInTheDocument()
  expect(screen.container.querySelector('[data-notion="two"] > section#fifth')).not.toBeNull()
})

test('names the notion on screen with a heading', async () => {
  await renderPresentation()
  await expect.element(page.getByRole('heading', { level: 1, name: 'Notion one' })).toBeInTheDocument()
})

test('starts on the first scene with an empty progress bar', async () => {
  await renderPresentation()
  await expect.element(progress()).toHaveAttribute('aria-valuenow', '0')
  await expect.element(page.getByText('Scène 1 sur 3')).toBeInTheDocument()
})

test('fills the progress bar with the scroll, up to the last scene of the notion', async () => {
  const { screen } = await renderPresentation()
  sectionOf(screen.container, 'second').scrollIntoView()
  await expect.element(progress()).toHaveAttribute('aria-valuenow', '50')
  sectionOf(screen.container, 'third').scrollIntoView()
  await expect.element(progress()).toHaveAttribute('aria-valuenow', '100')
  await expect.element(page.getByText('Scène 3 sur 3')).toBeInTheDocument()
})

test('draws the bar as wide as the progress', async () => {
  const { screen } = await renderPresentation()
  const track = progress().element()
  const bar = track.firstElementChild!
  expect(bar.getBoundingClientRect().width).toBe(0)
  sectionOf(screen.container, 'second').scrollIntoView()
  await expect.element(track).toHaveAttribute('aria-valuenow', '50')
  // The bar glides to its width.
  await vi.waitFor(() => {
    expect(bar.getBoundingClientRect().width).toBeCloseTo(track.clientWidth / 2, 0)
  })
})

test('offers a way out to the home page', async () => {
  await renderPresentation()
  await expect.element(page.getByRole('link', { name: 'Quitter la présentation' })).toHaveAttribute('href', '/')
})

test('names the next notion at the bottom of the last scene, and none after the last notion', async () => {
  const { screen } = await renderPresentation()
  const link = page.getByRole('link', { name: 'Cours suivant : Notion two' })
  await expect.element(link).toHaveAttribute('href', '/notion/two')
  const last = sectionOf(screen.container, 'third')
  expect(last.contains(link.element())).toBe(true)
  // Snapped by its bottom, so the line naming the next notion stays on screen.
  expect(getComputedStyle(last).scrollSnapAlign).toBe('end')
  expect(sectionOf(screen.container, 'fifth').textContent).not.toContain('Cours suivant')
})

test('leaves snapping to the steps of a scene that has its own snap points', async () => {
  const steps = createRawSnippet((item: () => { id: string }) => ({
    render: () =>
      `<div><p class="h-dvh snap-start">${item().id} step</p><p class="h-dvh snap-start">next step</p></div>`,
  }))
  const screen = await render(Presentation, {
    props: { notions: NOTIONS, start: 'one', scene: steps, onnotion: vi.fn() },
  })
  expect(getComputedStyle(sectionOf(screen.container, 'first')).scrollSnapAlign).toBe('none')
})

test('opens on the notion it starts from, below the ones before it', async () => {
  const { screen, main } = await renderPresentation('two')
  await vi.waitFor(() => {
    expect(main.scrollTop).toBe(sectionOf(screen.container, 'fourth').offsetTop)
  })
  await expect.element(page.getByRole('heading', { level: 1, name: 'Notion two' })).toBeInTheDocument()
  await expect.element(progress()).toHaveAttribute('aria-valuenow', '0')
})

test('moves into the next notion with one more scroll', async () => {
  const { screen, onnotion } = await renderPresentation()
  sectionOf(screen.container, 'fourth').scrollIntoView()
  await vi.waitFor(() => {
    expect(onnotion).toHaveBeenCalledWith(NOTIONS[1])
  })
  await expect.element(page.getByRole('heading', { level: 1, name: 'Notion two' })).toBeInTheDocument()
  await expect.element(page.getByText('Scène 1 sur 2')).toBeInTheDocument()
  await expect.element(progress()).toHaveAttribute('aria-valuenow', '0')
})

test('goes back into the previous notion by scrolling up', async () => {
  const { screen, onnotion } = await renderPresentation('two')
  await expect.element(page.getByRole('heading', { level: 1, name: 'Notion two' })).toBeInTheDocument()
  sectionOf(screen.container, 'third').scrollIntoView()
  await vi.waitFor(() => {
    expect(onnotion).toHaveBeenCalledWith(NOTIONS[0])
  })
  await expect.element(progress()).toHaveAttribute('aria-valuenow', '100')
})

test('brings up the first scene of another notion when the address names it', async () => {
  const { screen, main } = await renderPresentation()
  await screen.rerender({ start: 'two' })
  await vi.waitFor(() => {
    expect(main.scrollTop).toBe(sectionOf(screen.container, 'fourth').offsetTop)
  })
})

test('opens on the scene the address names, in any notion', async () => {
  history.replaceState(null, '', '#fifth')
  const { screen, main } = await renderPresentation('two')
  await vi.waitFor(() => {
    expect(main.scrollTop).toBe(sectionOf(screen.container, 'fifth').offsetTop)
  })
  await expect.element(page.getByText('Scène 2 sur 2')).toBeInTheDocument()
  history.replaceState(null, '', location.pathname)
})
