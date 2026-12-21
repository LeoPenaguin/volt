import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test, vi } from 'vitest'
import { feel } from '#lib/haptics.ts'
import Title from './Title.svelte'

// The real feels, watched: on the web they do nothing.
vi.mock('#lib/haptics.ts', { spy: true })

test('shows the scene text', async () => {
  await render(Title, { props: { text: 'Le courant circule.' } })
  await expect.element(page.getByText('Le courant circule.')).toBeVisible()
  await expect.element(page.getByRole('group')).not.toBeInTheDocument()
  await expect.element(page.getByRole('link')).not.toBeInTheDocument()
})

test('keeps the formula folded under « La formule » until pressed', async () => {
  await render(Title, {
    props: { text: 'Le courant circule.', formula: 'I = U / R' },
  })
  await expect.element(page.getByText('I = U / R')).not.toBeVisible()
  await page.getByText('La formule').click()
  await expect.element(page.getByText('I = U / R')).toBeVisible()
})

test('sets the text on paper when the scene has a backdrop, and on the page otherwise', async () => {
  const { rerender } = await render(Title, { props: { text: 'Le courant circule.', framed: true } })
  const text = page.getByText('Le courant circule.')
  await expect.element(text).toHaveClass('frame')
  await rerender({ framed: false })
  await expect.element(text).not.toHaveClass('frame')
})

test('feels a light touch as the formula unfolds', async () => {
  await render(Title, { props: { text: 'Le courant circule.', formula: 'I = U / R' } })
  await page.getByText('La formule').click()
  expect(feel).toHaveBeenCalledWith('touch')
})
