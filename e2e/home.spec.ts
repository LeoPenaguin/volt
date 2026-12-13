import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test('shows the app name on the home page', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1, name: 'Volt' })).toBeVisible()
})

test('has no WCAG 2.2 AA violation on the home page', async ({ page }) => {
  await page.goto('/')
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze()
  expect(results.violations).toEqual([])
})
