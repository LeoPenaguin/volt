import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test, vi } from 'vitest'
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

test('moves the water along the pipe, dark on the pale water', async () => {
  await renderAt(2)
  const flow = page.getByTestId('flow').element()
  const start = getComputedStyle(flow).strokeDashoffset
  await vi.waitFor(() => {
    expect(getComputedStyle(flow).strokeDashoffset).not.toBe(start)
  })
  expect(flow).toHaveClass('stroke-dark')
  expect(flow).not.toHaveClass('stroke-light')
})

test('pauses the flow while the diagram is off screen', async () => {
  await renderAt(2, false)
  await expect.element(page.getByTestId('flow')).toHaveStyle({ animationPlayState: 'paused' })
})
