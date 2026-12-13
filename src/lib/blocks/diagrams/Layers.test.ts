import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test } from 'vitest'
import Layers from './Layers.svelte'

const LABEL = 'Cinq étages empilés'

async function renderAt(step: number) {
  return render(Layers, { props: { step, playing: true, label: LABEL } })
}

test('describes the drawing to screen readers', async () => {
  await renderAt(0)
  await expect.element(page.getByRole('img', { name: LABEL })).toBeInTheDocument()
})

test('shows only the floors reached so far', async () => {
  await renderAt(1)
  const floors = page.getByTestId('floor')
  await expect.element(floors.nth(1)).toHaveStyle({ opacity: '1' })
  await expect.element(floors.nth(2)).toHaveStyle({ opacity: '0' })
})

test('highlights the floor of the current step', async () => {
  await renderAt(2)
  await expect.element(page.getByTestId('floor').nth(2)).toHaveAttribute('data-current', 'true')
  await expect.element(page.getByTestId('floor').nth(0)).toHaveAttribute('data-current', 'false')
})
