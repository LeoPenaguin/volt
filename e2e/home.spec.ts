import { expect, test } from '@playwright/test'
import { expectNoWcagViolation } from './a11y'

test('shows the app name on the home page, without a WCAG 2.2 AA violation', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1, name: 'Volt' })).toBeVisible()
  await expectNoWcagViolation(page)
})
