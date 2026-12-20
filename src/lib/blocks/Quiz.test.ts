import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test, vi } from 'vitest'
import { feel } from '#lib/haptics.ts'
import Quiz from './Quiz.svelte'

// The real feels, watched: on the web they do nothing.
vi.mock('#lib/haptics.ts', { spy: true })

const SINGLE = [{ text: 'Plus de force.', correct: true }, { text: 'Plus d’eau.' }, { text: 'Rien.' }]
const MULTIPLE = [{ text: 'Une pile.', correct: true }, { text: 'Une prise.', correct: true }, { text: 'Un fil.' }]
const EXPLANATION = 'Seule la hauteur change.'

async function renderQuiz(choices = SINGLE) {
  await render(Quiz, { props: { choices, explanation: EXPLANATION } })
}

const check = () => page.getByRole('button', { name: 'Valider' }).click()

test('asks for a single answer when one choice is right, and waits for one to be picked', async () => {
  await renderQuiz()
  await expect.element(page.getByRole('group', { name: 'Une seule réponse' })).toBeInTheDocument()
  await expect.element(page.getByRole('radio', { name: 'Plus de force.' })).toBeInTheDocument()
  await expect.element(page.getByRole('button', { name: 'Valider' })).toBeDisabled()
})

test('says the answer is right, then explains', async () => {
  await renderQuiz()
  await page.getByText('Plus de force.').click()
  await check()
  await expect.element(page.getByText('Bonne réponse.')).toBeVisible()
  await expect.element(page.getByText(EXPLANATION)).toBeVisible()
  await expect.element(page.getByRole('radio', { name: /^Plus de force\.\s*, bonne réponse$/ })).toBeDisabled()
  expect(feel).toHaveBeenLastCalledWith('done')
})

test('marks a wrong answer and the right one it missed, in words', async () => {
  await renderQuiz()
  await page.getByText('Rien.').click()
  await check()
  await expect.element(page.getByText('Pas tout à fait.')).toBeVisible()
  await expect.element(page.getByRole('radio', { name: /^Rien\.\s*, mauvaise réponse$/ })).toBeInTheDocument()
  await expect.element(page.getByRole('radio', { name: /^Plus de force\.\s*, réponse attendue$/ })).toBeInTheDocument()
  await expect.element(page.getByText(EXPLANATION)).toBeVisible()
  expect(feel).toHaveBeenLastCalledWith('touch')
})

test('keeps one pick at a time for a single answer, and feels each pick', async () => {
  await renderQuiz()
  await page.getByText('Rien.').click()
  await page.getByText('Plus de force.').click()
  await expect.element(page.getByRole('radio', { name: 'Rien.' })).not.toBeChecked()
  await expect.element(page.getByRole('radio', { name: 'Plus de force.' })).toBeChecked()
  expect(feel).toHaveBeenLastCalledWith('tick')
})

test('takes several picks when several choices are right', async () => {
  await renderQuiz(MULTIPLE)
  await expect.element(page.getByRole('group', { name: 'Plusieurs réponses possibles' })).toBeInTheDocument()
  await page.getByText('Une pile.').click()
  await page.getByText('Une prise.').click()
  await page.getByText('Un fil.').click()
  await page.getByText('Un fil.').click()
  await expect.element(page.getByRole('checkbox', { name: 'Une pile.' })).toBeChecked()
  await expect.element(page.getByRole('checkbox', { name: 'Un fil.' })).not.toBeChecked()
  await check()
  await expect.element(page.getByText('Bonne réponse.')).toBeVisible()
})

test('starts over when asked to try again', async () => {
  await renderQuiz()
  await page.getByText('Rien.').click()
  await check()
  await page.getByRole('button', { name: 'Réessayer' }).click()
  await expect.element(page.getByRole('radio', { name: 'Rien.' })).not.toBeChecked()
  await expect.element(page.getByText(EXPLANATION)).not.toBeInTheDocument()
  await expect.element(page.getByRole('button', { name: 'Valider' })).toBeDisabled()
})
