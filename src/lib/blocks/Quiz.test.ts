import confetti from 'canvas-confetti'
import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test, vi } from 'vitest'
import { feel } from '#lib/haptics.ts'
import Quiz from './Quiz.svelte'

// The real feels, watched: on the web they do nothing.
vi.mock('#lib/haptics.ts', { spy: true })
vi.mock('canvas-confetti', () => ({ default: vi.fn() }))

const CHOICES = [{ text: 'Plus de force.', correct: true }, { text: 'Plus d’eau.' }, { text: 'Rien.' }]
const EXPLANATION = 'Seule la hauteur change.'

async function renderQuiz() {
  const screen = await render(Quiz, { props: { choices: CHOICES, explanation: EXPLANATION } })
  screen.container.setAttribute('style', '--ground: #112233; --ui: #445566; --light: #778899')
  return screen
}

test('asks for one answer and says nothing before it is picked', async () => {
  await renderQuiz()
  await expect.element(page.getByRole('group', { name: 'Une seule réponse' })).toBeInTheDocument()
  await expect.element(page.getByRole('radio', { name: 'Plus de force.' })).toBeInTheDocument()
  await expect.element(page.getByText(EXPLANATION)).not.toBeInTheDocument()
  await expect.element(page.getByRole('button')).not.toBeInTheDocument()
})

test('answers a right pick at once, with confetti in the course colours', async () => {
  await renderQuiz()
  await page.getByText('Plus de force.').click()
  await expect.element(page.getByText('Oui !')).toBeVisible()
  await expect.element(page.getByText(EXPLANATION)).toBeVisible()
  await expect.element(page.getByRole('radio', { name: /^Plus de force\.\s*, bonne réponse$/ })).toBeChecked()
  expect(confetti).toHaveBeenCalledWith(expect.objectContaining({ colors: ['#112233', '#445566', '#778899'] }))
  expect(feel).toHaveBeenLastCalledWith('done')
})

test('answers a wrong pick at once, showing the right one, without confetti', async () => {
  vi.mocked(confetti).mockClear()
  await renderQuiz()
  await page.getByText('Rien.').click()
  await expect.element(page.getByText('Non.')).toBeVisible()
  await expect.element(page.getByRole('radio', { name: /^Rien\.\s*, mauvaise réponse$/ })).toBeChecked()
  await expect.element(page.getByRole('radio', { name: /^Plus de force\.\s*, bonne réponse$/ })).toBeInTheDocument()
  await expect.element(page.getByText(EXPLANATION)).toBeVisible()
  expect(confetti).not.toHaveBeenCalled()
  expect(feel).toHaveBeenLastCalledWith('touch')
})

test('lets another choice be picked after an answer', async () => {
  await renderQuiz()
  await page.getByText('Plus de force.').click()
  await page.getByText('Plus d’eau.').click()
  await expect.element(page.getByText('Non.')).toBeVisible()
  await expect.element(page.getByRole('radio', { name: /^Plus d’eau\.\s*, mauvaise réponse$/ })).toBeChecked()
  await expect.element(page.getByRole('radio', { name: 'Rien.' })).toBeEnabled()
})
