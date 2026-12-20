import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test } from 'vitest'
import OpenLoop from './OpenLoop.svelte'

const LABEL = 'Le dessin'

async function renderAt(step: number, playing = true) {
  return render(OpenLoop, { props: { step, playing, label: LABEL } })
}

test('describes the drawing to screen readers', async () => {
  await renderAt(0)
  await expect.element(page.getByRole('img', { name: LABEL })).toBeInTheDocument()
})

test('starts with the bulb lit and the current flowing', async () => {
  await renderAt(0)
  await expect.element(page.getByTestId('lit')).toHaveStyle({ opacity: '1' })
  await expect.element(page.getByTestId('flow')).toHaveStyle({ opacity: '1' })
})

test('stops everything once opened after the bulb', async () => {
  const { container } = await renderAt(1)
  expect(container.querySelector('[data-opening="after"]')).not.toBeNull()
  await expect.element(page.getByTestId('lit')).toHaveStyle({ opacity: '0' })
  await expect.element(page.getByTestId('flow')).toHaveStyle({ opacity: '0' })
})
