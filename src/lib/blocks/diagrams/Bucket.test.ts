import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test } from 'vitest'
import Bucket from './Bucket.svelte'

const LABEL = 'Un robinet au-dessus d’un seau'

async function renderAt(step: number, playing = true) {
  return render(Bucket, { props: { step, playing, label: LABEL } })
}

test('describes the drawing to screen readers', async () => {
  await renderAt(0)
  await expect.element(page.getByRole('img', { name: LABEL })).toBeInTheDocument()
})

test('fills the bucket a little more at each step', async () => {
  const { rerender } = await renderAt(0)
  const water = page.getByTestId('water')
  await expect.element(water).toHaveStyle({ transform: 'matrix(1, 0, 0, 1, 0, 0)' })
  await rerender({ step: 2 })
  await expect.element(water).toHaveStyle({ transform: 'matrix(1, 0, 0, 1, 0, -150)' })
})

test('keeps the bucket full past the last step', async () => {
  await renderAt(5)
  await expect.element(page.getByTestId('water')).toHaveStyle({ transform: 'matrix(1, 0, 0, 1, 0, -150)' })
})

test('pauses the stream while the diagram is off screen', async () => {
  await renderAt(0, false)
  await expect.element(page.getByTestId('stream')).toHaveStyle({ animationPlayState: 'paused' })
})
