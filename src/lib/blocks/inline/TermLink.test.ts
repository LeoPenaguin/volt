import { page, userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, onTestFinished, test, vi } from 'vitest'
import { TERMS } from '#lib/content/glossary.ts'
import { feel } from '#lib/haptics.ts'
import TermLink from './TermLink.svelte'

// The real feels, watched: on the web they do nothing.
vi.mock('#lib/haptics.ts', { spy: true })

test('opens the term card with its definition when the word is pressed', async () => {
  await render(TermLink, { props: { term: 'tension', label: 'la tension' } })
  await page.getByRole('button', { name: 'la tension' }).click()
  const card = page.getByRole('dialog', { name: 'Tension' })
  await expect.element(card).toBeVisible()
  await expect.element(card).toHaveAccessibleDescription(/La poussée qui fait circuler le courant/)
})

test('links the card to the scene that explains the term, and closes it on the way', async () => {
  await render(TermLink, { props: { term: 'volt', label: 'volts' } })
  await page.getByRole('button', { name: 'volts' }).click()
  const back = page.getByRole('link', { name: 'Revoir l’explication' })
  await expect.element(back).toHaveAttribute('href', '/notion/tension#push-is-voltage')
  back.element().addEventListener('click', (event) => {
    event.preventDefault()
  })
  await back.click()
  await expect.element(page.getByRole('dialog')).not.toBeInTheDocument()
})

test('offers no way back for a term no scene explains yet', async () => {
  onTestFinished(() => {
    delete TERMS.unexplained
  })
  TERMS.unexplained = { label: 'Inexpliqué', definition: 'Un mot sans scène.' }
  await render(TermLink, { props: { term: 'unexplained', label: 'mot' } })
  await page.getByRole('button', { name: 'mot' }).click()
  await expect.element(page.getByRole('dialog', { name: 'Inexpliqué' })).toBeVisible()
  await expect.element(page.getByRole('link', { name: 'Revoir l’explication' })).not.toBeInTheDocument()
})

test('closes the card with its close button', async () => {
  await render(TermLink, { props: { term: 'hertz', label: 'hertz' } })
  await page.getByRole('button', { name: 'hertz' }).click()
  await page.getByRole('button', { name: 'Fermer' }).click()
  await expect.element(page.getByRole('dialog')).not.toBeInTheDocument()
})

test('closes the card with the Escape key', async () => {
  await render(TermLink, { props: { term: 'ampere', label: 'ampère' } })
  await page.getByRole('button', { name: 'ampère' }).click()
  await expect.element(page.getByRole('dialog', { name: 'Ampère' })).toBeVisible()
  await userEvent.keyboard('{Escape}')
  await expect.element(page.getByRole('dialog')).not.toBeInTheDocument()
})

test('feels a light touch as the card opens', async () => {
  await render(TermLink, { props: { term: 'tension', label: 'la tension' } })
  await page.getByRole('button', { name: 'la tension' }).click()
  expect(feel).toHaveBeenCalledWith('touch')
})

test('opens its card in the colours of the notion it is in', async () => {
  const screen = await render(TermLink, { term: 'volt', label: 'volts' })
  screen.container.setAttribute('data-flat', '')
  screen.container.setAttribute('style', '--paper: #ffe600; --ink: #121110; --lift: #f2efe8')
  await page.getByRole('button', { name: 'volts' }).click()
  const card = page.getByRole('dialog', { name: 'Volt' })
  await expect.element(card).toHaveStyle({ color: 'rgb(18, 17, 16)' })
})
