import { createRawSnippet } from 'svelte'
import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test, vi } from 'vitest'
import Layout from './+layout.svelte'

vi.mock('$app/state', () => ({ page: { route: { id: '/(home)' } } }))
vi.mock('$app/navigation', () => ({ afterNavigate: vi.fn() }))
vi.mock('#lib/donation.ts', async (original) => ({ ...(await original<object>()), DONATIONS_ENABLED: false }))

test('calls for no donation where they are turned off', async () => {
  const children = createRawSnippet(() => ({ render: () => '<p></p>' }))
  await render(Layout, { props: { children, data: {}, params: {} } })
  await expect.element(page.getByRole('heading', { level: 1 })).toBeVisible()
  expect(page.getByRole('link', { name: /Faire un don/ }).query()).toBeNull()
  expect(page.getByRole('button', { name: 'Masquer l’appel aux dons' }).query()).toBeNull()
})
