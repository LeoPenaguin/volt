import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test } from 'vitest'
import WaterPipe from './WaterPipe.svelte'

const LABEL = 'Un tuyau en boucle'

async function renderAt(step: number, playing = true) {
  return render(WaterPipe, { props: { step, playing, label: LABEL } })
}

test('describes the drawing to screen readers', async () => {
  await renderAt(0)
  await expect.element(page.getByRole('img', { name: LABEL })).toBeInTheDocument()
})

test('shows an empty pipe at the first step', async () => {
  await renderAt(0)
  await expect.element(page.getByTestId('water')).toHaveStyle({ opacity: '0' })
  await expect.element(page.getByTestId('flow')).toHaveStyle({ opacity: '0' })
})

test('fills the pipe with still water at the second step', async () => {
  await renderAt(1)
  await expect.element(page.getByTestId('water')).toHaveStyle({ opacity: '1' })
  await expect.element(page.getByTestId('flow')).toHaveStyle({ opacity: '0' })
})

test('sets the water flowing at the third step', async () => {
  await renderAt(2)
  await expect.element(page.getByTestId('flow')).toHaveStyle({ opacity: '1', animationPlayState: 'running' })
})

test('pauses the flow while the diagram is off screen', async () => {
  await renderAt(2, false)
  await expect.element(page.getByTestId('flow')).toHaveStyle({ animationPlayState: 'paused' })
})
