import { render } from 'vitest-browser-svelte'
import { expect, test } from 'vitest'
import Cover from './Cover.svelte'

test('shows the diagram of the cover at its step, hidden from screen readers', async () => {
  const { container } = await render(Cover, { number: 3, cover: { diagram: 'circuit', step: 1 } })
  expect(container.querySelector('[aria-hidden="true"] [data-step="1"]')).not.toBeNull()
})

test('shows the number of the notion without a diagram', async () => {
  const { container } = await render(Cover, { number: 3, cover: undefined })
  expect(container.querySelector('[aria-hidden="true"]')).toHaveTextContent('3')
  expect(container.querySelector('[data-step]')).toBeNull()
})
