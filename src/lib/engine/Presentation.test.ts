import { createRawSnippet } from 'svelte'
import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test, vi } from 'vitest'
import { goto } from '$app/navigation'
import Presentation from './Presentation.svelte'

vi.mock('$app/navigation', () => ({ goto: vi.fn() }))

const SCENES = [{ id: 'first' }, { id: 'second' }, { id: 'third' }]

const scene = createRawSnippet((item: () => { id: string }) => ({
  render: () => `<p style="height: 100dvh">${item().id} scene</p>`,
}))

async function renderPresentation(next?: { title: string; slug: string }) {
  return render(Presentation, { props: { title: 'Test notion', scenes: SCENES, scene, next } })
}

const NEXT = { title: 'Next notion', slug: 'next' }

test('renders every scene with its id as anchor', async () => {
  const screen = await renderPresentation()
  await expect.element(page.getByText('second scene')).toBeInTheDocument()
  expect(screen.container.querySelector('section#third')).not.toBeNull()
})

test('names the presentation with a heading', async () => {
  await renderPresentation()
  await expect.element(page.getByRole('heading', { level: 1, name: 'Test notion' })).toBeInTheDocument()
})

test('starts on the first scene with an empty progress bar', async () => {
  await renderPresentation()
  await expect.element(page.getByRole('progressbar', { name: 'Progression' })).toHaveAttribute('aria-valuenow', '0')
  await expect.element(page.getByText('Scène 1 sur 3')).toBeInTheDocument()
})

test('fills the progress bar with the scroll, up to the last scene', async () => {
  const screen = await renderPresentation()
  screen.container.querySelector('section#second')!.scrollIntoView()
  await expect.element(page.getByRole('progressbar', { name: 'Progression' })).toHaveAttribute('aria-valuenow', '50')
  screen.container.querySelector('section#third')!.scrollIntoView()
  await expect.element(page.getByRole('progressbar', { name: 'Progression' })).toHaveAttribute('aria-valuenow', '100')
  await expect.element(page.getByText('Scène 3 sur 3')).toBeInTheDocument()
})

test('draws the bar as wide as the progress', async () => {
  const screen = await renderPresentation()
  const track = page.getByRole('progressbar', { name: 'Progression' }).element()
  const bar = track.firstElementChild!
  expect(bar.getBoundingClientRect().width).toBe(0)
  screen.container.querySelector('section#second')!.scrollIntoView()
  await expect.element(track).toHaveAttribute('aria-valuenow', '50')
  expect(bar.getBoundingClientRect().width).toBeCloseTo(track.clientWidth / 2, 0)
})

test('offers a way out to the home page', async () => {
  await renderPresentation()
  await expect.element(page.getByRole('link', { name: 'Quitter la présentation' })).toHaveAttribute('href', '/')
})

test('names the next notion at the bottom of the last scene', async () => {
  const screen = await renderPresentation(NEXT)
  const link = page.getByRole('link', { name: 'Cours suivant : Next notion' })
  await expect.element(link).toHaveAttribute('href', '/notion/next')
  const last = screen.container.querySelector('section#third')!
  expect(last.contains(link.element())).toBe(true)
  // Snapped by its bottom, so the line naming the next notion stays on screen.
  expect(getComputedStyle(last).scrollSnapAlign).toBe('end')
})

test('leaves snapping to the steps of a scene that has its own snap points', async () => {
  const steps = createRawSnippet((item: () => { id: string }) => ({
    render: () =>
      `<div><p class="h-dvh snap-start">${item().id} step</p><p class="h-dvh snap-start">next step</p></div>`,
  }))
  const screen = await render(Presentation, { props: { title: 'Test notion', scenes: SCENES, scene: steps } })
  const section = screen.container.querySelector('section#first')!
  expect(getComputedStyle(section).scrollSnapAlign).toBe('none')
})

test('opens the next notion when scrolling past the last scene', async () => {
  const screen = await renderPresentation(NEXT)
  screen.container.querySelector('section#third')!.scrollIntoView({ block: 'end' })
  await expect.element(page.getByRole('progressbar', { name: 'Progression' })).toHaveAttribute('aria-valuenow', '100')
  expect(goto).not.toHaveBeenCalled()
  screen.container.querySelector('main')!.lastElementChild!.scrollIntoView()
  await vi.waitFor(() => {
    expect(goto).toHaveBeenCalledWith('/notion/next')
  })
  await expect.element(page.getByText('Scène 3 sur 3')).toBeInTheDocument()
})
