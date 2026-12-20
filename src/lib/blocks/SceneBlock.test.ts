import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test } from 'vitest'
import SceneBlock from './SceneBlock.svelte'

test('renders the title page of a notion with its number, title and summary', async () => {
  await render(SceneBlock, {
    props: { scene: { id: 'one-opening', type: 'opening', number: 4, title: 'La tension', summary: 'Ce qui pousse.' } },
  })
  await expect.element(page.getByRole('img', { name: 'Cours 4' })).toBeVisible()
  await expect.element(page.getByText('La tension')).toBeVisible()
  await expect.element(page.getByText('Ce qui pousse.')).toBeVisible()
})

test('renders the title page of a notion that stands apart without a number', async () => {
  const scene = { id: 'one-opening', type: 'opening', title: 'Pourquoi ?', summary: 'Une raison.' } as const
  const { container } = await render(SceneBlock, { props: { scene } })
  await expect.element(page.getByText('Pourquoi ?')).toBeVisible()
  expect(container.querySelector('svg[aria-hidden="true"]')).toHaveTextContent('?')
})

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
  await expect.element(page.getByText(/Vide\./)).toBeInTheDocument()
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

test('renders a quiz scene as its question with the choices under it', async () => {
  await render(SceneBlock, {
    props: {
      scene: {
        id: 'check',
        type: 'quiz',
        question: 'Que change la hauteur ?',
        choices: [{ text: 'La force.', correct: true }, { text: 'Rien.' }],
        explanation: 'Plus haut, plus de force.',
      },
    },
  })
  await expect.element(page.getByText('Que change la hauteur ?')).toBeVisible()
  await page.getByText('Rien.').click()
  await page.getByRole('button', { name: 'Valider' }).click()
  await expect.element(page.getByText('Plus haut, plus de force.')).toBeVisible()
})

test('sets the text of a scene with a backdrop on paper', async () => {
  await render(SceneBlock, {
    props: { scene: { id: 'idea', type: 'title', text: 'Une idée.', backdrop: { subjects: ['current'] } } },
  })
  await expect.element(page.getByText('Une idée.')).toHaveClass('frame')
})

test('renders a slide scene piece by piece, with its link back to the notion grid', async () => {
  await render(SceneBlock, {
    props: {
      scene: {
        id: 'rules',
        type: 'slide',
        pieces: [
          { kind: 'heading', text: 'Trois règles' },
          { kind: 'text', text: 'Avant tout.' },
        ],
        home: 'Voir les notions',
      },
    },
  })
  await expect.element(page.getByRole('heading', { name: 'Trois règles' })).toBeVisible()
  await expect.element(page.getByText('Avant tout.')).toBeVisible()
  await expect.element(page.getByRole('link', { name: 'Voir les notions' })).toBeVisible()
})

test('shows a poster scene as a poster', async () => {
  await render(SceneBlock, { scene: { id: 'poster', type: 'poster', lines: [{ text: 'Une ligne' }] } })
  await expect.element(page.getByText('Une ligne')).toBeVisible()
})
