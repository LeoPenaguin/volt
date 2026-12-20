import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test } from 'vitest'
import WaterTower from './WaterTower.svelte'

const LABEL = 'Un réservoir et un robinet'

async function renderAt(step: number) {
  return render(WaterTower, { props: { step, playing: true, label: LABEL } })
}

test('describes the drawing to screen readers', async () => {
  await renderAt(0)
  await expect.element(page.getByRole('img', { name: LABEL })).toBeInTheDocument()
})

test('sets the tank low with a short jet at the first step', async () => {
  await renderAt(0)
  await expect.element(page.getByTestId('tank')).not.toHaveStyle({ transform: 'none' })
  await expect.element(page.getByTestId('jet').first()).toHaveStyle({ opacity: '1' })
  await expect.element(page.getByTestId('jet').last()).toHaveStyle({ opacity: '0' })
})

test('raises the tank and lengthens the jet at the second step', async () => {
  await renderAt(1)
  await expect.element(page.getByTestId('tank')).toHaveStyle({ transform: 'none' })
  await expect.element(page.getByTestId('jet').first()).toHaveStyle({ opacity: '0' })
  await expect.element(page.getByTestId('jet').last()).toHaveStyle({ opacity: '1' })
})
