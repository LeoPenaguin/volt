import { expect, test } from '@playwright/test'
import { expectNoWcagViolation } from './a11y'

test('opens the lexicon from the home page and opens the course that explains a term', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: /Lexique/ }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Lexique' })).toBeVisible()
  await expectNoWcagViolation(page)
  await page.locator('#volt').getByRole('link').first().click()
  await expect(page).toHaveURL('/notion/tension#push-is-voltage')
})
