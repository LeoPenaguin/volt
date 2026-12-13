import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test } from 'vitest'
import { findNotion } from '#lib/content/notions.ts'
import Page from './+page.svelte'
import { entries, load } from './+page.ts'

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
  await expect.element(page.getByText("L'électricité est partout. On la voit rarement.")).toBeVisible()
  await expect.element(page.getByText('Et les formules ?')).toBeInTheDocument()
})
