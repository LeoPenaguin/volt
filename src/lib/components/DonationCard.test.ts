import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test, vi } from 'vitest'
import { markCardSeen } from '#lib/donation.ts'
import DonationCard from './DonationCard.svelte'

vi.mock('#lib/donation.ts', { spy: true })

test('says what Volt lives on, and counts as seen once in the middle of the screen', async () => {
  vi.mocked(markCardSeen).mockClear()
  await page.viewport(390, 800)
  const { container } = await render(DonationCard)
  container.style.paddingTop = '300px'
  await expect.element(page.getByText('Volt est gratuit et sans publicité. Il vit des dons.')).toBeVisible()
  await expect.element(page.getByRole('link', { name: /Faire un don/ })).toBeVisible()
  await vi.waitFor(() => {
    expect(markCardSeen).toHaveBeenCalled()
  })
})
