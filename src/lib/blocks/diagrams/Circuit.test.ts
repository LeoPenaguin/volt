import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test } from 'vitest'
import Circuit from './Circuit.svelte'

const LABEL = 'Une pile et une ampoule'

async function renderAt(step: number, playing = true) {
  return render(Circuit, { props: { step, playing, label: LABEL } })
}

// The wires drawn for each step, one layer each: only the current step's shows.
function expectWiresOf(step: number) {
  const layers = page.getByTestId('wires').elements()
  expect(layers.map((layer) => getComputedStyle(layer).opacity)).toEqual(
    layers.map((_, index) => (index === step ? '1' : '0')),
  )
}

test('describes the drawing to screen readers', async () => {
  await renderAt(0)
  await expect.element(page.getByRole('img', { name: LABEL })).toHaveAttribute('data-step', '0')
})

test('leaves a wire apart and the bulb off while the loop is open', async () => {
  await renderAt(0)
  expectWiresOf(0)
  await expect.element(page.getByTestId('glow')).toHaveStyle({ opacity: '0' })
  await expect.element(page.getByTestId('lit')).toHaveStyle({ opacity: '0' })
  await expect.element(page.getByTestId('flow')).toHaveStyle({ opacity: '0' })
})

test('lights the bulb and sets the current going round once the loop is closed', async () => {
  await renderAt(1)
  expectWiresOf(1)
  await expect.element(page.getByTestId('glow')).toHaveStyle({ opacity: '1' })
  await expect.element(page.getByTestId('lit')).toHaveStyle({ opacity: '1' })
  await expect.element(page.getByTestId('flow')).toHaveStyle({ opacity: '1', animationPlayState: 'running' })
})

test('opens the switch and stops everything at the last step', async () => {
  await renderAt(2)
  expectWiresOf(2)
  await expect.element(page.getByTestId('glow')).toHaveStyle({ opacity: '0' })
  await expect.element(page.getByTestId('lit')).toHaveStyle({ opacity: '0' })
})

test('pauses the current while the diagram is off screen', async () => {
  await renderAt(1, false)
  await expect.element(page.getByTestId('flow')).toHaveStyle({ animationPlayState: 'paused' })
})
