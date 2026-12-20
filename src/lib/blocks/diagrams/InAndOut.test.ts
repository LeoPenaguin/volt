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
  await expect.element(page.getByTestId('count').first()).toHaveTextContent('5 entrent')
  await expect.element(page.getByTestId('count').last()).toHaveTextContent('5 sortent')
})

test('pauses the electrons off screen', async () => {
  await renderAt(1, false)
  await expect.element(page.getByTestId('in')).toHaveStyle({ animationPlayState: 'paused' })
})
