import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test } from 'vitest'
import TwoTanks from './TwoTanks.svelte'

const LABEL = 'Le dessin'

async function renderAt(step: number, playing = true) {
  return render(TwoTanks, { props: { step, playing, label: LABEL } })
}

test('describes the drawing to screen readers', async () => {
  await renderAt(0)
  await expect.element(page.getByRole('img', { name: LABEL })).toBeInTheDocument()
})

test('lets nothing flow between tanks at the same height', async () => {
  await renderAt(0)
  await expect.element(page.getByTestId('raised')).toHaveStyle({ transform: 'none' })
  await expect.element(page.getByTestId('flow')).toHaveStyle({ opacity: '0', animationPlayState: 'paused' })
})

test('raises a tank and makes the water run', async () => {
  await renderAt(1)
  await expect.element(page.getByTestId('difference')).toHaveStyle({ opacity: '1' })
  await expect.element(page.getByTestId('raised')).not.toHaveStyle({ transform: 'none' })
  await expect.element(page.getByTestId('flow')).toHaveStyle({ opacity: '1', animationPlayState: 'running' })
})

test('ends on a bird alone on its wire', async () => {
  await renderAt(2)
  await expect.element(page.getByTestId('bird')).toHaveStyle({ opacity: '1' })
  await expect.element(page.getByTestId('tanks')).toHaveStyle({ opacity: '0' })
  await expect.element(page.getByTestId('flow')).toHaveStyle({ animationPlayState: 'paused' })
})
