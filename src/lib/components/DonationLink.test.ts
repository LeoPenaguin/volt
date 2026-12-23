import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test } from 'vitest'
import { DONATION_URL } from '#lib/donation.ts'
import DonationLink from './DonationLink.svelte'

const NAME = 'Faire un don (ouvre Ko-fi dans le navigateur)'

test('leads to the donation page, named for what it opens, with a decorative heart', async () => {
  await render(DonationLink)
  const link = page.getByRole('link', { name: NAME })
  await expect.element(link).toHaveAttribute('href', DONATION_URL)
  await expect.element(link).toHaveTextContent('Faire un don')
  expect(link.element().querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
  expect(link.element().getBoundingClientRect().height).toBeGreaterThanOrEqual(44)
})

test('is red with cream words on the cream boxes, cream with a red heart on the home page', async () => {
  const { rerender } = await render(DonationLink)
  const link = page.getByRole('link', { name: NAME })
  await expect.element(link).toHaveStyle({ backgroundColor: 'rgb(200, 16, 46)', color: 'rgb(245, 234, 217)' })
  await rerender({ light: true })
  await expect.element(link).toHaveStyle({ backgroundColor: 'rgb(245, 234, 217)', color: 'rgb(42, 26, 11)' })
  expect(link.element().querySelector('svg')).toHaveStyle({ color: 'rgb(200, 16, 46)' })
})
