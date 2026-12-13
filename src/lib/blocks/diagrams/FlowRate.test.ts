import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test } from 'vitest'
import FlowRate from './FlowRate.svelte'

const LABEL = 'Un tuyau barré d’un trait'

async function renderAt(step: number, playing = true) {
  return render(FlowRate, { props: { step, playing, label: LABEL } })
}

function visibleDrops() {
  return page
    .getByTestId('drop')
    .elements()
    .filter((element) => getComputedStyle(element).opacity === '1').length
}

test('describes the drawing to screen readers', async () => {
  await renderAt(0)
  await expect.element(page.getByRole('img', { name: LABEL })).toBeInTheDocument()
})

test('shows no drops, then a few, then many', async () => {
  const { rerender } = await renderAt(0)
  expect(visibleDrops()).toBe(0)
  await rerender({ step: 1 })
  await expect.poll(visibleDrops).toBe(3)
  await rerender({ step: 2 })
  await expect.poll(visibleDrops).toBe(12)
})

test('pauses the drops while the diagram is off screen', async () => {
  await renderAt(2, false)
  await expect.element(page.getByTestId('drops')).toHaveStyle({ animationPlayState: 'paused' })
})
