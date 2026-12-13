import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test } from 'vitest'
import Page from './+page.svelte'

test('lists the terms in alphabetical order, with their definition', async () => {
  await render(Page)
  await expect.element(page.getByRole('heading', { level: 1, name: 'Lexique' })).toBeVisible()
  const labels = page
    .getByRole('term')
    .elements()
    .map((element) => element.textContent)
  expect(labels).toEqual([...labels].sort((first, second) => first.localeCompare(second, 'fr')))
  await expect.element(page.getByText('L’unité de la tension.', { exact: false })).toBeVisible()
})

test('links an explained term back to its scene, and leaves the others without a link', async () => {
  await render(Page)
  const volt = page.elementLocator(document.getElementById('volt')!)
  await expect.element(volt.getByRole('link')).toHaveAttribute('href', '/notion/tension#push-is-voltage')
  const courant = page.elementLocator(document.getElementById('courant')!)
  await expect.element(courant.getByRole('link')).not.toBeInTheDocument()
  await expect.element(page.getByRole('link', { name: 'Accueil' })).toHaveAttribute('href', '/')
})

test('gives each term an anchor', async () => {
  await render(Page)
  expect(document.getElementById('volt')).not.toBeNull()
})
