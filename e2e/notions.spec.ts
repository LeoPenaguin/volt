import { expect, test } from '@playwright/test'
import { NOTIONS } from '../src/lib/content/notions.ts'
import { expectNoWcagViolation } from './a11y'

for (const { slug, title } of NOTIONS) {
  test(`reads the notion « ${title} » to its end without a WCAG 2.2 AA violation`, async ({ page }) => {
    await page.goto(`/notion/${slug}`)
    await expectNoWcagViolation(page)
    // Its last scene: the next notion follows in the same scroll.
    await page.locator(`[data-notion="${slug}"] > section`).last().scrollIntoViewIfNeeded()
    await expect(page.getByRole('progressbar', { name: 'Progression' })).toHaveAttribute('aria-valuenow', '100')
    await expectNoWcagViolation(page)
  })
}
