import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test } from 'vitest'
import Direction from './Direction.svelte'

const LABEL = 'Un fil et des charges'

async function renderAt(step: number, playing = true) {
  return render(Direction, { props: { step, playing, label: LABEL } })
}

test('describes the drawing to screen readers', async () => {
  await renderAt(0)
  await expect.element(page.getByRole('img', { name: LABEL })).toBeInTheDocument()
})

test('moves the charges one way at the first step', async () => {
  await renderAt(0)
  await expect.element(page.getByTestId('charges')).toHaveAttribute('data-motion', 'one-way')
  await expect.element(page.getByTestId('back-arrow')).toHaveStyle({ opacity: '0' })
})

test('moves the charges back and forth at the second step', async () => {
  await renderAt(1)
  await expect.element(page.getByTestId('charges')).toHaveAttribute('data-motion', 'back-and-forth')
  await expect.element(page.getByTestId('back-arrow')).toHaveStyle({ opacity: '1' })
})

test('pauses the charges while the diagram is off screen', async () => {
  await renderAt(1, false)
  await expect.element(page.getByTestId('charges')).toHaveStyle({ animationPlayState: 'paused' })
})
