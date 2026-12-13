import { page, userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test } from 'vitest'
import TermLink from './TermLink.svelte'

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
  await render(TermLink, { props: { term: 'watt', label: 'watt' } })
  await page.getByRole('button', { name: 'watt' }).click()
  await expect.element(page.getByRole('dialog', { name: 'Watt' })).toBeVisible()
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
