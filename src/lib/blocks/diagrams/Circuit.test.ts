import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test } from 'vitest'
import Circuit from './Circuit.svelte'

const LABEL = 'Une pile et une ampoule'

async function renderAt(step: number, playing = true) {
  return render(Circuit, { props: { step, playing, label: LABEL } })
}

test('describes the drawing to screen readers', async () => {
  await renderAt(0)
  await expect.element(page.getByRole('img', { name: LABEL })).toHaveAttribute('data-step', '0')
})

test('leaves the switch open and the bulb off at first', async () => {
  await renderAt(0)
  await expect.element(page.getByTestId('lever')).not.toHaveStyle({ transform: 'none' })
  await expect.element(page.getByTestId('lit')).toHaveStyle({ opacity: '0' })
  await expect.element(page.getByTestId('flow')).toHaveStyle({ opacity: '0' })
})

test('lights the bulb and sets the current going round once the loop is closed', async () => {
  await renderAt(1)
  await expect.element(page.getByTestId('lever')).toHaveStyle({ transform: 'none' })
  await expect.element(page.getByTestId('lit')).toHaveStyle({ opacity: '1' })
  await expect.element(page.getByTestId('flow')).toHaveStyle({ opacity: '1', animationPlayState: 'running' })
})

test('opens the switch and stops everything at the last step', async () => {
  await renderAt(2)
  await expect.element(page.getByTestId('lever')).not.toHaveStyle({ transform: 'none' })
  await expect.element(page.getByTestId('lit')).toHaveStyle({ opacity: '0' })
})

test('pauses the current while the diagram is off screen', async () => {
  await renderAt(1, false)
  await expect.element(page.getByTestId('flow')).toHaveStyle({ animationPlayState: 'paused' })
})
