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

test('renders a calculator scene as text with a calculator under it', async () => {
  await render(SceneBlock, {
    props: {
      scene: {
        id: 'try',
        type: 'calculator',
        text: 'Essayez.',
        quantities: [
          { label: 'Tension', unit: 'V', value: 2 },
          { label: 'Courant', unit: 'A', value: 3 },
          { label: 'Puissance', unit: 'W', value: 6 },
        ],
      },
    },
  })
  await expect.element(page.getByText('Essayez.')).toBeVisible()
  await expect.element(page.getByRole('status').getByText('6 watts égale 2 volts fois 3 ampères')).toBeInTheDocument()
})

test('sets the text of a scene with a backdrop on paper', async () => {
  await render(SceneBlock, {
    props: { scene: { id: 'idea', type: 'title', text: 'Une idée.', backdrop: { subjects: ['current'] } } },
  })
  await expect.element(page.getByText('Une idée.')).toHaveClass('frame')
})
