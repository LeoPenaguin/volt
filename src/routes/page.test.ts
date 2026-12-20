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

test('tells on each card what the notion is about and the time it takes', async () => {
  await page.viewport(800, 900)
  await render(Page)
  const name = /La tension.*Ce qui pousse le courant.*Environ \d+ min/
  await expect.element(page.getByRole('link', { name })).toBeVisible()
})

test('lays the cards out in two columns on a phone, without the sentence the title page says', async () => {
  await page.viewport(360, 640)
  await render(Page)
  const [apart, first, second, third] = [...document.querySelectorAll('li')].map((card) => card.getBoundingClientRect())
  expect(apart.left).toBe(first.left)
  expect(apart.right).toBe(second.right)
  expect(apart.bottom).toBeLessThan(first.top)
  expect(second.top).toBe(first.top)
  expect(second.left).toBeGreaterThan(first.right)
  expect(third.left).toBe(first.left)
  await expect.element(page.getByText(/Ce qui pousse le courant/)).toHaveStyle({ display: 'none' })
})

test('links to the lexicon', async () => {
  await render(Page)
  await expect.element(page.getByRole('link', { name: /Lexique/ })).toHaveAttribute('href', '/reference/lexique')
})
