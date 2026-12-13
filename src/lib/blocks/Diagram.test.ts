import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test } from 'vitest'
import Diagram from './Diagram.svelte'

const STEPS = ['Un tuyau vide.', "Le tuyau est plein d'eau.", "L'eau circule."]

// Within the screen's width: sliding captions move sideways only.
function isOnScreen(element: Element) {
  const { left, right } = element.getBoundingClientRect()
  return left >= 0 && right <= window.innerWidth
}

async function renderDiagram(captions?: 'rise' | 'slide') {
  window.scrollTo(0, 0) // the page keeps the scroll of the previous test
  return render(Diagram, { props: { diagram: 'water-pipe', label: 'Un tuyau en boucle', steps: STEPS, captions } })
}

test('draws the named diagram', async () => {
  await renderDiagram()
  await expect.element(page.getByRole('img', { name: 'Un tuyau en boucle' })).toBeInTheDocument()
})

test('lists one caption per step, in order', async () => {
  await renderDiagram()
  await expect.element(page.getByRole('listitem').nth(2)).toHaveTextContent("L'eau circule.")
})

test('moves to the step whose caption is scrolled to', async () => {
  await renderDiagram()
  const drawing = page.getByRole('img', { name: 'Un tuyau en boucle' })
  await expect.element(drawing).toHaveAttribute('data-step', '0')
  page.getByText("L'eau circule.").element().scrollIntoView({ block: 'center' })
  await expect.element(drawing).toHaveAttribute('data-step', '2')
  await expect.element(page.getByTestId('flow')).toHaveStyle({ animationPlayState: 'running' })
})

test('slides the next caption in from the right while the current one stays in place', async () => {
  await renderDiagram('slide')
  const captions = page.getByRole('listitem')
  await expect.poll(() => isOnScreen(captions.nth(0).element())).toBe(true)
  await expect
    .poll(() => captions.nth(1).element().getBoundingClientRect().left)
    .toBeGreaterThanOrEqual(window.innerWidth)
})

test('brings the caption of the scrolled step to the middle', async () => {
  const screen = await renderDiagram('slide')
  const stepScreens = screen.container.querySelectorAll('ol[aria-hidden="true"] > li')
  stepScreens[1].scrollIntoView()
  await expect.element(page.getByRole('img', { name: 'Un tuyau en boucle' })).toHaveAttribute('data-step', '1')
  await expect.poll(() => isOnScreen(page.getByRole('listitem').nth(1).element())).toBe(true)
})

test('gives screen readers each sliding caption once', async () => {
  await renderDiagram('slide')
  await expect.element(page.getByRole('listitem')).toHaveLength(3)
})
