import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test } from 'vitest'
import Page from './+page.svelte'

test('shows the app name as the main heading', async () => {
  await render(Page)
  await expect.element(page.getByRole('heading', { level: 1, name: 'Volt' })).toBeVisible()
})

test('links each notion card to its presentation', async () => {
  await render(Page)
  await expect.element(page.getByRole('link', { name: /Introduction/ })).toHaveAttribute('href', '/notion/introduction')
})

test('tells on each card what the notion is about, its number of screens and the time it takes', async () => {
  await render(Page)
  const name = /La tension.*Ce qui pousse le courant.*\d+ écrans · environ \d+ min/
  await expect.element(page.getByRole('link', { name })).toBeVisible()
})

test('links to the lexicon', async () => {
  await render(Page)
  await expect.element(page.getByRole('link', { name: /Lexique/ })).toHaveAttribute('href', '/reference/lexique')
})
