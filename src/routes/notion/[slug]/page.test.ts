import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test, vi } from 'vitest'
import { goto } from '$app/navigation'
import { findNotion } from '#lib/content/notions.ts'
import Page from './+page.svelte'
import { entries, load } from './+page.ts'

vi.mock('$app/navigation', () => ({ goto: vi.fn() }))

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
  await expect.element(page.getByText('Et les formules ?')).toBeInTheDocument()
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
