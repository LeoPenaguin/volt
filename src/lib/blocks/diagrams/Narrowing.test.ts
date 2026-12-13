import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test } from 'vitest'
import Narrowing from './Narrowing.svelte'

const LABEL = 'Un tuyau qui se rétrécit'

async function renderAt(step: number, playing = true) {
  return render(Narrowing, { props: { step, playing, label: LABEL } })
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

test('lets every drop through the wide pipe', async () => {
  await renderAt(0)
  await expect.poll(visibleDrops).toBe(12)
  await expect.element(page.getByTestId('narrowing').first()).toHaveStyle({ transform: 'matrix(0, 0, 0, 1, 0, 0)' })
})

test('narrows the pipe and lets fewer drops through', async () => {
  await renderAt(1)
  await expect.poll(visibleDrops).toBe(4)
  await expect.element(page.getByTestId('narrowing').first()).toHaveStyle({ transform: 'none' })
})

test('pauses the drops while the diagram is off screen', async () => {
  await renderAt(0, false)
  await expect.element(page.getByTestId('drops')).toHaveStyle({ animationPlayState: 'paused' })
})
