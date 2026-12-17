import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test } from 'vitest'
import { findNotion, NOTIONS } from '#lib/content/notions.ts'
import Page from './+page.svelte'
import { entries, load } from './+page.ts'

type LoadEvent = Parameters<typeof load>[0]

test('prerenders one page per notion', async () => {
  expect(await entries()).toContainEqual({ slug: 'introduction' })
})

test('loads the notion named in the address', async () => {
  const data = await load({ params: { slug: 'introduction' } } as LoadEvent)
  expect(data).toEqual({ notion: findNotion('introduction'), next: findNotion('etages') })
})

test('has no next notion after the last one', async () => {
  const data = await load({ params: { slug: NOTIONS.at(-1)!.slug } } as LoadEvent)
  expect(data).toHaveProperty('next', undefined)
})

test('answers 404 for an unknown notion', () => {
  expect(() => load({ params: { slug: 'nothing' } } as LoadEvent)).toThrow(expect.objectContaining({ status: 404 }))
})

test('presents the notion scene by scene', async () => {
  const notion = findNotion('introduction')!
  const next = findNotion('etages')
  await render(Page, { props: { data: { notion, next }, params: { slug: 'introduction' } } })
  await expect.element(page.getByRole('heading', { level: 1, name: 'Introduction' })).toBeInTheDocument()
  await expect.element(page.getByText("L'électricité est partout. On la voit rarement.")).toBeVisible()
  await expect.element(page.getByText('Et les formules ?')).toBeInTheDocument()
  await expect.element(page.getByRole('link', { name: `Cours suivant : ${next!.title}` })).toBeInTheDocument()
})
