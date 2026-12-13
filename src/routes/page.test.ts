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

test('links to the lexicon', async () => {
  await render(Page)
  await expect.element(page.getByRole('link', { name: /Lexique/ })).toHaveAttribute('href', '/reference/lexique')
})
