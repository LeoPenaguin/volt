import { expect, test } from '@playwright/test'
import { expectNoWcagViolation } from './a11y'

test('opens a notion from its card and reads it to the end', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: /Introduction/ }).click()
  await expect(page.getByText("L'électricité est partout. On la voit rarement.")).toBeVisible()

  await page.getByText('Les notions sont indépendantes.').scrollIntoViewIfNeeded()
  await expect(page.getByRole('progressbar', { name: 'Progression' })).toHaveAttribute('aria-valuenow', '4')
})

test('opens a presentation at the scene named in the link', async ({ page }) => {
  await page.goto('/notion/introduction#two-operations')
  await expect(page.getByText('Deux opérations suffisent')).toBeInViewport()
  await expect(page.getByRole('progressbar', { name: 'Progression' })).toHaveAttribute('aria-valuenow', '3')
})

test('leaves the presentation for the home page', async ({ page }) => {
  await page.goto('/notion/introduction')
  await page.getByRole('link', { name: 'Quitter la présentation' }).click()
  await expect(page).toHaveURL('/')
})

test('has no WCAG 2.2 AA violation in a presentation', async ({ page }) => {
  await page.goto('/notion/introduction')
  await expectNoWcagViolation(page)
})

test('advances a diagram step by step while scrolling', async ({ page }) => {
  await page.goto('/notion/tension')
  const drawing = page.getByRole('img', { name: /Un tuyau en boucle fermée/ })
  await expect(drawing).toHaveAttribute('data-step', '0')
  await page.getByText("Une pompe pousse l'eau").scrollIntoViewIfNeeded()
  await expect(drawing).toHaveAttribute('data-step', '2')
})
