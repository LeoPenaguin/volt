import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, onTestFinished, test } from 'vitest'
import { TERMS } from '#lib/content/glossary.ts'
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

test('names the courses a term appears in, the one that explains it first, each a link to its scene', async () => {
  await render(Page)
  const links = page.elementLocator(document.getElementById('volt')!).getByRole('link')
  await expect.element(links.first()).toHaveAccessibleName('La tension (volt)')
  await expect.element(links.first()).toHaveAttribute('href', '/notion/tension#push-is-voltage')
  expect(links.elements().length).toBeGreaterThan(1)
  await expect.element(page.getByRole('link', { name: 'Accueil' })).toHaveAttribute('href', '/')
})

test('leaves a term no course cites without a link', async () => {
  onTestFinished(() => {
    delete TERMS.unexplained
  })
  TERMS.unexplained = { label: 'Inexpliqué', definition: 'Un mot sans scène.' }
  await render(Page)
  await expect
    .element(page.elementLocator(document.getElementById('unexplained')!).getByRole('link'))
    .not.toBeInTheDocument()
})

test('gives each term an anchor', async () => {
  await render(Page)
  expect(document.getElementById('volt')).not.toBeNull()
})
