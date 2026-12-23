import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test, vi } from 'vitest'
import DonationBanner from './DonationBanner.svelte'

test('says what Volt lives on, in cream, with a way to give and a cross to hide it', async () => {
  const onhide = vi.fn()
  const { container } = await render(DonationBanner, { props: { onhide } })
  const text = 'Volt est gratuit et sans publicité. Il tient grâce aux dons de celles et ceux qui l’utilisent.'
  await expect.element(page.getByText(text)).toBeVisible()
  expect(container.firstElementChild).toHaveStyle({ backgroundColor: 'rgb(245, 234, 217)', color: 'rgb(42, 26, 11)' })
  await expect.element(page.getByRole('link', { name: /Faire un don/ })).toBeVisible()
  await page.getByRole('button', { name: 'Masquer l’appel aux dons' }).click()
  expect(onhide).toHaveBeenCalledOnce()
})

test('takes a quarter of a small phone screen at most', async () => {
  await page.viewport(360, 640)
  const { container } = await render(DonationBanner, { props: { onhide: vi.fn() } })
  const banner = container.firstElementChild!
  expect(banner.getBoundingClientRect().height).toBeLessThanOrEqual(160)
  expect(banner.scrollHeight).toBeLessThanOrEqual(banner.clientHeight)
})
