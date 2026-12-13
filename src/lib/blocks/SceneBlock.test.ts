import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test } from 'vitest'
import SceneBlock from './SceneBlock.svelte'

test('renders a title scene as text', async () => {
  await render(SceneBlock, { props: { scene: { id: 'idea', type: 'title', text: 'Une idée.' } } })
  await expect.element(page.getByText('Une idée.')).toBeVisible()
})

test('renders a diagram scene as a drawing with captions', async () => {
  await render(SceneBlock, {
    props: {
      scene: { id: 'loop', type: 'diagram', diagram: 'water-pipe', label: 'Un tuyau', steps: ['Vide.'] },
    },
  })
  await expect.element(page.getByRole('img', { name: 'Un tuyau' })).toBeInTheDocument()
  await expect.element(page.getByText('Vide.')).toBeInTheDocument()
})
