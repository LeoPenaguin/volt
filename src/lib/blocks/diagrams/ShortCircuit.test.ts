import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test } from 'vitest'
import ShortCircuit from './ShortCircuit.svelte'

const LABEL = 'Un circuit et un raccourci'

async function renderAt(step: number, playing = true) {
  return render(ShortCircuit, { props: { step, playing, label: LABEL } })
}

test('describes the drawing to screen readers', async () => {
  await renderAt(0)
  await expect.element(page.getByRole('img', { name: LABEL })).toBeInTheDocument()
})

test('sends the current through the bulb in a normal loop', async () => {
  await renderAt(0)
  await expect.element(page.getByTestId('current')).toHaveAttribute('data-motion', 'through-bulb')
  await expect.element(page.getByTestId('bypass')).toHaveStyle({ opacity: '0' })
  await expect.element(page.getByTestId('heat')).toHaveStyle({ opacity: '0' })
})

test('sends the current through the shortcut and heats the wires', async () => {
  await renderAt(1)
  await expect.element(page.getByTestId('current')).toHaveAttribute('data-motion', 'shortcut')
  await expect.element(page.getByTestId('bypass')).toHaveStyle({ opacity: '1' })
  await expect.element(page.getByTestId('heat')).toHaveStyle({ opacity: '0.45' })
})

test('melts the fuse and stops the current at the last step', async () => {
  await renderAt(2)
  await expect.element(page.getByTestId('current')).toHaveAttribute('data-motion', 'stopped')
  await expect.element(page.getByTestId('fuse-link')).toHaveStyle({ opacity: '0' })
})

test('stays stopped past the last step', async () => {
  await renderAt(4)
  await expect.element(page.getByTestId('current')).toHaveAttribute('data-motion', 'stopped')
})

test('pauses the current while the diagram is off screen', async () => {
  await renderAt(1, false)
  await expect.element(page.getByTestId('current')).toHaveStyle({ animationPlayState: 'paused' })
})
