import { createRawSnippet } from 'svelte'
import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import { afterNavigate } from '$app/navigation'
import Layout from './+layout.svelte'
import Page from './+page.svelte'

const route = vi.hoisted(() => ({ id: '/(home)' }))
vi.mock('$app/state', () => ({ page: { route } }))
vi.mock('$app/navigation', () => ({ afterNavigate: vi.fn() }))

beforeEach(() => {
  route.id = '/(home)'
})

const COURSE = '/(home)/notion/[slug]'
const children = createRawSnippet(() => ({ render: () => '<p>Course sheet</p>' }))
const renderHome = () => render(Layout, { props: { children, data: {}, params: {} } })

type Navigation = Parameters<Parameters<typeof afterNavigate>[0]>[0]

function arriveFrom(from: Navigation['from']) {
  const [arrived] = vi.mocked(afterNavigate).mock.lastCall!
  arrived({ from } as Navigation)
}

test('shows the app name as the main heading', async () => {
  await renderHome()
  await expect.element(page.getByRole('heading', { level: 1, name: 'Volt' })).toBeVisible()
})

test('links each notion card to its presentation', async () => {
  await renderHome()
  await expect.element(page.getByRole('link', { name: /Introduction/ })).toHaveAttribute('href', '/notion/introduction')
})

test('tells on each card what the notion is about and the time it takes', async () => {
  await page.viewport(800, 900)
  await renderHome()
  const name = /La tension.*Ce qui pousse le courant.*Environ \d+ min/
  await expect.element(page.getByRole('link', { name })).toBeVisible()
})

test('lays the cards out in two columns on a phone, without the sentence the title page says', async () => {
  await page.viewport(360, 640)
  await renderHome()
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
  await renderHome()
  await expect.element(page.getByRole('link', { name: /Lexique/ })).toHaveAttribute('href', '/reference/lexique')
})

test('names the home page in the tab', async () => {
  await render(Page)
  expect(document.title).toBe('Accueil · Volt')
})

test('keeps the home page under a course, out of reach', async () => {
  route.id = COURSE
  await renderHome()
  await expect.element(page.getByText('Course sheet')).toBeVisible()
  expect(document.querySelector('main')).toHaveAttribute('inert')
})

test('gives the focus back to the tile a course was opened from', async () => {
  await renderHome()
  const tile = page.getByRole('link', { name: /La tension/ })
  route.id = COURSE
  tile.element().addEventListener('click', (event) => event.preventDefault())
  await tile.click()
  route.id = '/(home)'
  arriveFrom({ route: { id: COURSE }, url: new URL('/notion/introduction', location.href) } as Navigation['from'])
  expect(document.activeElement).toBe(tile.element())
})

test('gives the focus to the tile of the course closed, opened from a link', async () => {
  await renderHome()
  arriveFrom({ route: { id: COURSE }, url: new URL('/notion/tension', location.href) } as Navigation['from'])
  expect(document.activeElement).toBe(page.getByRole('link', { name: /La tension/ }).element())
})

test('leaves the focus alone on the way in, and while a course stays open', async () => {
  await renderHome()
  const before = document.activeElement
  arriveFrom(null)
  expect(document.activeElement).toBe(before)
  route.id = COURSE
  await renderHome()
  arriveFrom({ route: { id: COURSE }, url: new URL('/notion/tension', location.href) } as Navigation['from'])
  expect(document.activeElement).toBe(before)
})

test('offers to give, beside the app name, on the same line', async () => {
  await renderHome()
  const pill = page.getByRole('link', { name: 'Faire un don (ouvre Ko-fi dans le navigateur)' }).first()
  const title = page.getByRole('heading', { level: 1 }).element().getBoundingClientRect()
  const { left, top, bottom } = pill.element().getBoundingClientRect()
  expect(left).toBeGreaterThan(title.right)
  expect(top).toBeLessThan(title.bottom)
  expect(bottom).toBeGreaterThan(title.top)
})

describe('the call for donations between the rows', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  const banner = () => page.getByRole('button', { name: 'Masquer l’appel aux dons' })

  test('comes after the second row of tiles, across the grid', async () => {
    await page.viewport(360, 640)
    await renderHome()
    const items = [...document.querySelectorAll('main li')]
    expect(items[3].contains(banner().element())).toBe(true)
    const [apart, , , call, after] = items.map((item) => item.getBoundingClientRect())
    expect(call.width).toBe(apart.width)
    expect(call.top).toBeGreaterThan(items[2].getBoundingClientRect().bottom)
    expect(after.top).toBeGreaterThan(call.bottom)
  })

  test('stays hidden once hidden, even after a restart, the focus on the next tile', async () => {
    const { unmount } = await renderHome()
    await banner().click()
    await expect.element(banner()).not.toBeInTheDocument()
    expect(document.activeElement).toBe(page.getByRole('link', { name: /Le circuit/ }).element())
    await unmount()
    await renderHome()
    await expect.element(page.getByRole('heading', { level: 1 })).toBeVisible()
    expect(banner().query()).toBeNull()
  })
})
