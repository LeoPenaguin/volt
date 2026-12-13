import { expect, test } from '@playwright/test'
import { NOTIONS } from '../src/lib/content/notions.ts'
import { expectNoWcagViolation } from './a11y'

for (const { slug, title } of NOTIONS) {
  test(`reads the notion « ${title} » to its end without a WCAG 2.2 AA violation`, async ({ page }) => {
    await page.goto(`/notion/${slug}`)
    await expectNoWcagViolation(page)
    await page.locator('main').evaluate((main) => {
      main.scrollTo(0, main.scrollHeight)
    })
    await expect(page.getByRole('progressbar', { name: 'Progression' })).toHaveAttribute('aria-valuenow', '100')
    await expectNoWcagViolation(page)
  })
}
