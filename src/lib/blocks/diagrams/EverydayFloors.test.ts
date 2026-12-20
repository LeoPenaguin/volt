import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test } from 'vitest'
import EverydayFloors from './EverydayFloors.svelte'

const LABEL = 'Le dessin'

async function renderAt(step: number, playing = true) {
  return render(EverydayFloors, { props: { step, playing, label: LABEL } })
}

test('describes the drawing to screen readers', async () => {
  await renderAt(0)
  await expect.element(page.getByRole('img', { name: LABEL })).toBeInTheDocument()
})

test('lights the floor of the current object and hides the next ones', async () => {
  await renderAt(1)
  await expect.element(page.getByTestId('floor').nth(1)).toHaveAttribute('data-lit', 'true')
  await expect.element(page.getByTestId('floor').nth(0)).toHaveAttribute('data-lit', 'false')
  await expect.element(page.getByTestId('object').nth(1)).toHaveStyle({ opacity: '1' })
  await expect.element(page.getByTestId('object').nth(2)).toHaveStyle({ opacity: '0' })
})

test('lights every floor for the phone', async () => {
  await renderAt(3)
  await expect.element(page.getByTestId('object').nth(3)).toHaveStyle({ opacity: '1' })
  expect(
    page
      .getByTestId('floor')
      .elements()
      .map((floor) => floor.getAttribute('data-lit')),
  ).toEqual(Array(5).fill('true'))
})
