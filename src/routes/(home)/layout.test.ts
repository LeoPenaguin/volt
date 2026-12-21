import { createRawSnippet } from 'svelte'
import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { beforeEach, expect, test, vi } from 'vitest'
import { afterNavigate } from '$app/navigation'
import Layout from './+layout.svelte'
import Page from './+page.svelte'

const route = vi.hoisted(() => ({ id: '/(home)' }))
const navigating = vi.hoisted(() => ({ type: null as string | null }))
vi.mock('$app/state', () => ({ page: { route }, navigating }))
vi.mock('$app/navigation', () => ({ afterNavigate: vi.fn() }))

beforeEach(() => {
  route.id = '/(home)'
  navigating.type = null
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

test('keeps the home page under a course, out of reach behind a flat veil, its title still above', async () => {
  route.id = COURSE
  await renderHome()
  await expect.element(page.getByText('Course sheet')).toBeVisible()
  expect(document.querySelector('main')).toHaveAttribute('inert')
  const veil = document.querySelector<HTMLElement>('main ~ [aria-hidden="true"]')!
  expect(veil).toHaveTextContent('Volt')
  expect(veil).toHaveStyle({ backgroundColor: 'rgba(10, 8, 6, 0.6)', backdropFilter: 'none', filter: 'none' })
})

test('fades the veil in as a course opens, and not when the page opens on one', async () => {
  route.id = COURSE
  const opened = await renderHome()
  const veil = () => document.querySelector<HTMLElement>('main ~ [aria-hidden="true"]')!
  expect(veil().getAnimations()).toHaveLength(0)
  await opened.unmount()
  navigating.type = 'link'
  await renderHome()
  expect(veil().getAnimations()).not.toHaveLength(0)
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
