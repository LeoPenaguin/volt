import { expect, test } from '@playwright/test'
import { expectNoWcagViolation } from './a11y'

test('opens a notion from its card and reads it to the end', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: /Introduction/ }).click()
  await expect(page.getByText("L'électricité est partout. On la voit rarement.")).toBeVisible()

  await page.getByText('Les notions sont indépendantes.').scrollIntoViewIfNeeded()
  await expect(page.getByRole('progressbar', { name: 'Progression' })).toHaveAttribute('aria-valuenow', '100')
})

test('opens a presentation at the scene named in the link', async ({ page }) => {
  await page.goto('/notion/introduction#two-operations')
  await expect(page.getByText('Deux opérations suffisent')).toBeInViewport()
  await expect(page.getByRole('progressbar', { name: 'Progression' })).toHaveAttribute('aria-valuenow', '50')
})

test('leaves the presentation for the home page', async ({ page }) => {
  await page.goto('/notion/introduction')
  await page.getByRole('link', { name: 'Quitter la présentation' }).click()
  await expect(page).toHaveURL('/')
})

test('goes back to the notion grid from the last scene of the introduction', async ({ page }) => {
  await page.goto('/notion/introduction#start-anywhere')
  await page.getByRole('link', { name: 'Voir les notions' }).click()
  await expect(page).toHaveURL('/')
})

test('names the next notion at the end, then scrolls into it', async ({ page }) => {
  await page.goto('/notion/introduction#start-anywhere')
  // The last scene holds the line naming the next notion within its screen.
  await page.locator('section#start-anywhere').evaluate((section) => {
    section.scrollIntoView({ block: 'start' })
  })
  await expect(page.getByRole('link', { name: 'Cours suivant : Les étages de l’électronique' })).toBeInViewport()
  await page.locator('[data-notion="etages"] > section').first().scrollIntoViewIfNeeded()
  await expect(page).toHaveURL('/notion/etages')
  await expect(page).toHaveTitle('Les étages de l’électronique · Volt')
  await expect(page.getByRole('heading', { level: 1, name: 'Les étages de l’électronique' })).toBeAttached()
})

test('scrolls back up into the previous notion', async ({ page }) => {
  await page.goto('/notion/etages')
  await expect(page.locator('[data-notion="etages"] > section').first()).toBeInViewport({ ratio: 0.9 })
  await page.locator('section#start-anywhere').scrollIntoViewIfNeeded()
  await expect(page).toHaveURL('/notion/introduction')
  await expect(page.getByRole('progressbar', { name: 'Progression' })).toHaveAttribute('aria-valuenow', '100')
})

test('has no WCAG 2.2 AA violation in a presentation', async ({ page }) => {
  await page.goto('/notion/introduction')
  await expectNoWcagViolation(page)
})

test('has no WCAG 2.2 AA violation on a notion with a colour of its own', async ({ page }) => {
  await page.goto('/notion/tension')
  await expect(page.getByRole('img', { name: /pompe à eau/ })).toHaveCSS('opacity', '1')
  await expectNoWcagViolation(page)
})

test('advances a diagram step by step while scrolling', async ({ page }) => {
  await page.goto('/notion/tension')
  const drawing = page.getByRole('img', { name: /Un tuyau en boucle fermée/ })
  await expect(drawing).toHaveAttribute('data-step', '0')
  const progress = page.getByRole('progressbar', { name: 'Progression' })
  await expect(progress).toHaveAttribute('aria-valuenow', '0')
  // One screen per step, as a snapped swipe would land (WebKit does not snap after a scripted scroll).
  const scrollToStep = (index: number) =>
    page.locator('main').evaluate((main, step) => {
      const diagram = main.querySelector<HTMLElement>('#water-loop')!
      main.scrollTo(0, diagram.offsetTop + step * main.clientHeight)
    }, index)
  await scrollToStep(1)
  await expect(drawing).toHaveAttribute('data-step', '1')
  await expect(progress).toHaveAttribute('aria-valuenow', '20')
  await scrollToStep(2)
  await expect(drawing).toHaveAttribute('data-step', '2')
  await expect(progress).toHaveAttribute('aria-valuenow', '30')
})

test('opens the term card when a linked word is tapped, then goes back to its explanation', async ({ page }) => {
  await page.goto('/notion/introduction#four-words')
  // The prerendered button is there before the page hydrates: press again until the card opens.
  await expect(async () => {
    await page.locator('section#four-words').getByRole('button', { name: 'Volt' }).click()
    await expect(page.getByRole('dialog', { name: 'Volt' })).toBeVisible({ timeout: 500 })
  }).toPass()
  await expectNoWcagViolation(page)
  await page.getByRole('link', { name: 'Revoir l’explication' }).click()
  await expect(page).toHaveURL('/notion/tension#push-is-voltage')
  await expect(page.getByText('Cette poussée s’appelle la')).toBeInViewport()
})
