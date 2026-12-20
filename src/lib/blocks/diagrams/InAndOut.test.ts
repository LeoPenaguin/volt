import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test } from 'vitest'
import InAndOut from './InAndOut.svelte'

const LABEL = 'Le dessin'

async function renderAt(step: number, playing = true) {
  return render(InAndOut, { props: { step, playing, label: LABEL } })
}

test('describes the drawing to screen readers', async () => {
  await renderAt(0)
  await expect.element(page.getByRole('img', { name: LABEL })).toBeInTheDocument()
})

test('shows only the electrons that come in at first', async () => {
  await renderAt(0)
  await expect.element(page.getByTestId('in')).toHaveStyle({ opacity: '1', animationPlayState: 'running' })
  await expect.element(page.getByTestId('out')).toHaveStyle({ opacity: '0' })
})

test('shows them come out, then counts as many on both sides', async () => {
  await renderAt(2)
  await expect.element(page.getByTestId('out')).toHaveStyle({ opacity: '1' })
  await expect.element(page.getByTestId('count').first()).toHaveStyle({ opacity: '1' })
  expect(page.getByTestId('count').first().element().textContent).toMatch(/5\s*entrent/)
  expect(page.getByTestId('count').last().element().textContent).toMatch(/5\s*sortent/)
})

test('pauses the electrons off screen', async () => {
  await renderAt(1, false)
  await expect.element(page.getByTestId('in')).toHaveStyle({ animationPlayState: 'paused' })
})
