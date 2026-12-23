import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test, vi } from 'vitest'
import { afterNavigate, goto } from '$app/navigation'
import { findNotion } from '#lib/content/notions.ts'
import Page from './+page.svelte'
import { entries, load } from './+page.ts'

vi.mock('$app/navigation', () => ({ goto: vi.fn(), afterNavigate: vi.fn() }))
const navigating = vi.hoisted(() => ({ type: null as string | null }))
vi.mock('$app/state', () => ({ navigating }))

type LoadEvent = Parameters<typeof load>[0]

test('prerenders one page per notion', async () => {
  expect(await entries()).toContainEqual({ slug: 'introduction' })
})

test('loads the notion named in the address', async () => {
  const data = await load({ params: { slug: 'introduction' } } as LoadEvent)
  expect(data).toEqual({ notion: findNotion('introduction') })
})

test('answers 404 for an unknown notion', () => {
  expect(() => load({ params: { slug: 'nothing' } } as LoadEvent)).toThrow(expect.objectContaining({ status: 404 }))
})

test('presents the notion scene by scene', async () => {
  const notion = findNotion('introduction')!
  await render(Page, { props: { data: { notion }, params: { slug: 'introduction' } } })
  await expect.element(page.getByRole('heading', { level: 1, name: 'Introduction' })).toBeInTheDocument()
  await expect.element(page.getByText("L'électricité est partout.")).toBeVisible()
  await expect.element(page.getByText('Les formules restent à part', { exact: false })).toBeInTheDocument()
  await expect
    .element(page.getByRole('link', { name: "Cours suivant : Qu'est-ce que l'électricité ?" }))
    .toBeInTheDocument()
})

test('follows the notion on screen in the address and the tab title', async () => {
  await render(Page, { props: { data: { notion: findNotion('introduction')! }, params: { slug: 'introduction' } } })
  document.querySelector('section#start-anywhere')!.scrollIntoView({ block: 'end' })
  document.querySelector('[data-notion="electricite"] > section')!.scrollIntoView()
  await vi.waitFor(() => {
    expect(goto).toHaveBeenCalledWith('/notion/electricite', { state: {}, shallow: true, replace: true })
  })
  await vi.waitFor(() => {
    expect(document.title).toBe("Qu'est-ce que l'électricité ? · Volt")
  })
})

test('keeps the address when it already names the notion on screen', async () => {
  history.replaceState(null, '', '/notion/electricite#door-spark')
  vi.mocked(goto).mockClear()
  await render(Page, { props: { data: { notion: findNotion('introduction')! }, params: { slug: 'introduction' } } })
  document.querySelector('[data-notion="electricite"] > section')!.scrollIntoView()
  await vi.waitFor(() => {
    expect(document.title).toBe("Qu'est-ce que l'électricité ? · Volt")
  })
  expect(goto).not.toHaveBeenCalled()
  history.replaceState(null, '', '/')
})

type Navigation = Parameters<Parameters<typeof afterNavigate>[0]>[0]

async function closeAfterComingFrom(routeId: string | null) {
  await render(Page, { props: { data: { notion: findNotion('introduction')! }, params: { slug: 'introduction' } } })
  const [arrived] = vi.mocked(afterNavigate).mock.lastCall!
  arrived({ from: routeId === null ? null : { route: { id: routeId } } } as Navigation)
  await page.getByRole('link', { name: 'Fermer le cours' }).click()
}

test('opens in a modal sheet named after the course, drawn in place when the page opens on it', async () => {
  await render(Page, { props: { data: { notion: findNotion('introduction')! }, params: { slug: 'introduction' } } })
  const sheet = page.getByRole('dialog', { name: 'Introduction' })
  await expect.element(sheet).toHaveAttribute('aria-modal', 'true')
  expect(sheet.element().getAnimations()).toHaveLength(0)
})

test('rises over the home page when a tile brings it up', async () => {
  navigating.type = 'link'
  await render(Page, { props: { data: { notion: findNotion('introduction')! }, params: { slug: 'introduction' } } })
  navigating.type = null
  expect(page.getByRole('dialog').element().getAnimations()).not.toHaveLength(0)
})

test('goes back to the home page it was opened from when closed', async () => {
  const back = vi.spyOn(history, 'back').mockImplementation(() => undefined)
  await closeAfterComingFrom('/(home)')
  expect(back).toHaveBeenCalledOnce()
  back.mockRestore()
})

test('puts the home page in its place when closed after opening from a link, without scrolling it', async () => {
  vi.mocked(goto).mockClear()
  await closeAfterComingFrom(null)
  expect(goto).toHaveBeenCalledWith('/', { replace: true, reset: false })
})

test('ends the last course with a word on what comes next, and a button home', async () => {
  vi.mocked(goto).mockClear()
  await render(Page, { props: { data: { notion: findNotion('introduction')! }, params: { slug: 'introduction' } } })
  await expect
    .element(page.getByRole('heading', { level: 2, name: "C'est la fin, pour l'instant." }))
    .toBeInTheDocument()
  await expect.element(page.getByText("D'autres arriveront peut-être.", { exact: false })).toBeInTheDocument()
  await page.getByRole('button', { name: 'Revenir à l’accueil' }).click()
  expect(goto).toHaveBeenCalledWith('/', { replace: true, reset: false })
})

test('stops between two courses on the call for donations once a day at most', async () => {
  localStorage.clear()
  const props = { data: { notion: findNotion('introduction')! }, params: { slug: 'introduction' } }
  const { unmount } = await render(Page, { props })
  const card = page.getByText('Volt est gratuit et sans publicité. Il vit des dons.')
  await expect.element(card).toBeInTheDocument()
  expect(document.querySelector('[data-notion="introduction"] + [data-pause]')).not.toBeNull()
  card.element().scrollIntoView({ block: 'center' })
  await vi.waitFor(() => {
    expect(localStorage.length).toBe(1)
  })
  await unmount()
  await render(Page, { props })
  await vi.waitFor(() => {
    expect(document.querySelector('[data-notion="electricite"]')).not.toBeNull()
  })
  expect(card.query()).toBeNull()
})
