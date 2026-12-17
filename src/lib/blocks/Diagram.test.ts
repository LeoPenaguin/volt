import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { afterEach, expect, test, vi } from 'vitest'
import { feel } from '#lib/haptics.ts'
import Diagram from './Diagram.svelte'

// The real feels, watched: on the web they do nothing.
vi.mock('#lib/haptics.ts', { spy: true })

afterEach(() => {
  vi.mocked(feel).mockClear()
})

const STEPS = ['Un tuyau vide.', "Le tuyau est plein d'eau.", "L'eau circule."]

// Within the screen's width: sliding captions move sideways only.
function isOnScreen(element: Element) {
  const { left, right } = element.getBoundingClientRect()
  return left >= 0 && right <= window.innerWidth
}

async function renderDiagram() {
  window.scrollTo(0, 0) // the page keeps the scroll of the previous test
  return render(Diagram, { props: { diagram: 'water-pipe', label: 'Un tuyau en boucle', steps: STEPS } })
}

test('draws the named diagram', async () => {
  await renderDiagram()
  await expect.element(page.getByRole('img', { name: 'Un tuyau en boucle' })).toBeInTheDocument()
})

test('lists one caption per step, in order', async () => {
  await renderDiagram()
  await expect.element(page.getByRole('listitem').nth(2)).toHaveTextContent("L'eau circule.")
})

test('moves to the step whose screen is scrolled to', async () => {
  const screen = await renderDiagram()
  const drawing = page.getByRole('img', { name: 'Un tuyau en boucle' })
  await expect.element(drawing).toHaveAttribute('data-step', '0')
  screen.container.querySelectorAll('ol[aria-hidden="true"] > li')[2].scrollIntoView({ block: 'center' })
  await expect.element(drawing).toHaveAttribute('data-step', '2')
  await expect.element(page.getByTestId('flow')).toHaveStyle({ animationPlayState: 'running' })
})

test('slides the next caption in from the right while the current one stays in place', async () => {
  await renderDiagram()
  const captions = page.getByRole('listitem')
  await expect.poll(() => isOnScreen(captions.nth(0).element())).toBe(true)
  await expect
    .poll(() => captions.nth(1).element().getBoundingClientRect().left)
    .toBeGreaterThanOrEqual(window.innerWidth)
})

test('brings the caption of the scrolled step to the middle', async () => {
  const screen = await renderDiagram()
  const stepScreens = screen.container.querySelectorAll('ol[aria-hidden="true"] > li')
  stepScreens[1].scrollIntoView()
  await expect.element(page.getByRole('img', { name: 'Un tuyau en boucle' })).toHaveAttribute('data-step', '1')
  await expect.poll(() => isOnScreen(page.getByRole('listitem').nth(1).element())).toBe(true)
})

test('gives screen readers each sliding caption once', async () => {
  await renderDiagram()
  await expect.element(page.getByRole('listitem')).toHaveLength(3)
})

test('keeps the last caption in place once the steps are over, while the drawing leaves upwards', async () => {
  const screen = await renderDiagram()
  const after = document.createElement('div')
  after.style.height = '200vh'
  document.body.append(after)
  const stepScreens = screen.container.querySelectorAll('ol[aria-hidden="true"] > li')
  stepScreens[2].scrollIntoView()
  window.scrollBy(0, window.innerHeight / 2)
  const captions = page.getByRole('listitem')
  // The caption before has left to the side: the scroll has been applied.
  await expect.poll(() => isOnScreen(captions.nth(1).element())).toBe(false)
  expect(isOnScreen(captions.nth(2).element())).toBe(true)
  after.remove()
})

test('feels each step as the drawing shows it going down, and a notch going back up', async () => {
  const screen = await renderDiagram()
  const stepScreens = screen.container.querySelectorAll('ol[aria-hidden="true"] > li')
  stepScreens[1].scrollIntoView({ block: 'center' })
  await expect.poll(() => vi.mocked(feel).mock.calls).toEqual([['appear']])
  stepScreens[0].scrollIntoView({ block: 'center' })
  await expect.poll(() => vi.mocked(feel).mock.calls).toEqual([['appear'], ['tick']])
})

test('feels a plain notch for a step the drawing gives no feel to', async () => {
  window.scrollTo(0, 0)
  const screen = await render(Diagram, { props: { diagram: 'water-tower', label: 'Un réservoir', steps: STEPS } })
  screen.container.querySelectorAll('ol[aria-hidden="true"] > li')[2].scrollIntoView({ block: 'center' })
  await expect.poll(() => vi.mocked(feel).mock.lastCall).toEqual(['tick'])
})
