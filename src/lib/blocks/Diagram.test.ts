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
  await expect
    .element(
      page
        .getByRole('listitem')
        .nth(2)
        .getByText(/L'eau circule\./),
    )
    .toBeInTheDocument()
})

test('stops at every step, however strong the swipe', async () => {
  const screen = await renderDiagram()
  const steps = [...screen.container.querySelectorAll('ol[aria-hidden="true"] > li')]
  expect(steps.map((step) => getComputedStyle(step).scrollSnapStop)).toEqual(['always', 'always', 'always'])
})

test('moves to the step whose screen is scrolled to', async () => {
  const screen = await renderDiagram()
  const drawing = page.getByRole('img', { name: 'Un tuyau en boucle' })
  await expect.element(drawing).toHaveAttribute('data-step', '0')
  screen.container.querySelectorAll('ol[aria-hidden="true"] > li')[2].scrollIntoView({ block: 'center' })
  await expect.element(drawing).toHaveAttribute('data-step', '2')
  await expect.element(page.getByTestId('flow')).toHaveStyle({ animationPlayState: 'running' })
})

test('piles the captions up, throws the one read aside and brings it back', async () => {
  const screen = await renderDiagram()
  const cards = page.getByRole('listitem').elements()
  const stepScreens = screen.container.querySelectorAll('ol[aria-hidden="true"] > li')
  const bottomOf = (index: number) => cards[index].getBoundingClientRect().bottom
  const rightOf = (index: number) => cards[index].getBoundingClientRect().right
  // The next cards stick out below, without their text.
  expect(bottomOf(1)).toBeGreaterThan(bottomOf(0))
  expect(bottomOf(2)).toBeGreaterThan(bottomOf(1))
  expect(cards[1].firstElementChild).toHaveStyle({ opacity: '0' })
  const resting = bottomOf(0)

  stepScreens[1].scrollIntoView()
  await expect.poll(() => rightOf(0)).toBeLessThan(0)
  await expect.poll(() => bottomOf(1)).toBeCloseTo(resting, 0)
  await expect.element(page.getByRole('listitem').nth(1)).toHaveStyle({ opacity: '1' })
  await expect.poll(() => getComputedStyle(cards[1].firstElementChild!).opacity).toBe('1')

  stepScreens[0].scrollIntoView()
  await expect.poll(() => rightOf(0)).toBeGreaterThan(0)
})

test('shows the cards left under the current one, two at most', async () => {
  window.scrollTo(0, 0)
  const steps = [...STEPS, 'Encore.']
  const screen = await render(Diagram, { props: { diagram: 'layers', label: 'Des étages', steps } })
  const opacities = () =>
    [...screen.container.querySelectorAll<HTMLElement>('li.frame')].map((card) => Number(card.style.opacity))
  expect(opacities()).toEqual([1, 0.5, 0.25, 0])
  screen.container.querySelectorAll('ol[aria-hidden="true"] > li')[2].scrollIntoView()
  await expect.poll(opacities).toEqual([1, 1, 1, 0.5])
})

test('counts the captions on their cards', async () => {
  await renderDiagram()
  await expect.element(page.getByRole('listitem').nth(1).getByText('2/3')).toBeInTheDocument()
})

test('brings up the step of a caption when a link in it takes the focus', async () => {
  window.scrollTo(0, 0)
  const steps = ['Un [[circuit]].', 'Le [[courant]] passe.']
  await render(Diagram, { props: { diagram: 'circuit', label: 'Un circuit', steps } })
  const drawing = page.getByRole('img', { name: 'Un circuit' })
  page.getByRole('button', { name: 'circuit' }).element().focus()
  await expect.element(drawing).toHaveAttribute('data-step', '0')
  page.getByRole('button', { name: 'courant' }).element().focus()
  await expect.element(drawing).toHaveAttribute('data-step', '1')
})

test('gives screen readers each caption once', async () => {
  await renderDiagram()
  await expect.element(page.getByRole('listitem')).toHaveLength(3)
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

test('feels nothing more as it comes on screen on its first step', async () => {
  window.scrollTo(0, 0)
  await render(Diagram, { props: { diagram: 'flow-rate', label: 'Un tuyau', steps: STEPS } })
  await expect.element(page.getByTestId('drops')).toHaveStyle({ animationPlayState: 'running' })
  expect(feel).not.toHaveBeenCalled()
})
