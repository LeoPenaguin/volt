import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test } from 'vitest'
import TwoBuckets from './TwoBuckets.svelte'

const LABEL = 'Le dessin'

async function renderAt(step: number, playing = true) {
  return render(TwoBuckets, { props: { step, playing, label: LABEL } })
}

test('describes the drawing to screen readers', async () => {
  await renderAt(0)
  await expect.element(page.getByRole('img', { name: LABEL })).toBeInTheDocument()
})

test('fills both buckets to the same level after a year', async () => {
  await renderAt(2)
  await expect.element(page.getByTestId('time')).toHaveStyle({ transform: 'matrix(1, 0, 0, 1, 300, 0)' })
  await expect.element(page.getByTestId('same')).toHaveStyle({ opacity: '1' })
  await expect.element(page.getByTestId('water').first()).toHaveStyle({ transform: 'matrix(1, 0, 0, 1, 0, -150)' })
  await expect.element(page.getByTestId('water').last()).toHaveStyle({ transform: 'matrix(1, 0, 0, 1, 0, -150)' })
})

test('runs the jet now and then, and pauses it off screen', async () => {
  await renderAt(0, false)
  await expect.element(page.getByTestId('jet')).toHaveStyle({ animationPlayState: 'paused' })
  expect(getComputedStyle(page.getByTestId('trickle').element()).animationName).toBe('none')
})
