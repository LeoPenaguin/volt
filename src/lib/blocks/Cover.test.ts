import { render } from 'vitest-browser-svelte'
import { expect, test } from 'vitest'
import type { Notion } from '#lib/content/schema.ts'
import Cover from './Cover.svelte'

const NOTION: Notion = {
  slug: 'one',
  title: 'One',
  summary: 'Summary',
  scenes: [
    { id: 'a', type: 'title', text: 'a', backdrop: { subjects: ['voltage', 'current'] } },
    { id: 'b', type: 'title', text: 'b' },
    { id: 'c', type: 'diagram', diagram: 'circuit', label: 'Circuit', steps: ['c'] },
  ],
}

test('shows the diagram of the cover at its step, hidden from screen readers', async () => {
  const { container } = await render(Cover, { notion: { ...NOTION, cover: { diagram: 'circuit', step: 1 } } })
  expect(container.querySelector('[aria-hidden="true"] [data-step="1"]')).not.toBeNull()
})

test('shows dots in the colours of the subjects without a diagram', async () => {
  const screen = await render(Cover, { notion: NOTION })
  const dots = screen.getByTestId('dots').element()
  expect(getComputedStyle(dots).backgroundImage).toContain('linear-gradient')
  expect(screen.container.querySelector('[data-step]')).toBeNull()
})

test('shows dots in the colour of the notion when it has one', async () => {
  const scenes: Notion['scenes'] = [{ id: 'a', type: 'title', text: 'a' }]
  const screen = await render(Cover, { notion: { ...NOTION, color: '#ffa62b', scenes } })
  expect(getComputedStyle(screen.getByTestId('dots').element()).backgroundImage).toContain('linear-gradient')
})
