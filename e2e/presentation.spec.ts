import { expect, test } from '@playwright/test'
import { expectNoWcagViolation } from './a11y'

test('opens a presentation at the scene named in the link', async ({ page }) => {
  await page.goto('/notion/introduction#two-operations')
  await expect(page.getByText('Deux opérations suffisent')).toBeInViewport()
  await expect(page.getByRole('progressbar', { name: 'Progression' })).toHaveAttribute('aria-valuenow', '4')
})

test('goes back to the notion grid from the last scene of the introduction', async ({ page }) => {
  await page.goto('/notion/introduction#start-anywhere')
  await page.getByRole('link', { name: 'Voir les notions' }).click()
  await expect(page).toHaveURL('/')
})

test('names the next notion at the end, scrolls into it, then back up into the previous one', async ({ page }) => {
  await page.goto('/notion/introduction#start-anywhere')
  // The last scene holds the line naming the next notion within its screen.
  await page.locator('section#start-anywhere').evaluate((section) => {
    section.scrollIntoView({ block: 'start' })
  })
  await expect(page.getByRole('link', { name: "Cours suivant : Qu'est-ce que l'électricité ?" })).toBeInViewport()
  await page.locator('[data-notion="electricite"] > section').first().scrollIntoViewIfNeeded()
  await expect(page).toHaveURL('/notion/electricite')
  await expect(page).toHaveTitle("Qu'est-ce que l'électricité ? · Volt")
  await expect(page.getByRole('heading', { level: 1, name: "Qu'est-ce que l'électricité ?" })).toBeAttached()
  await page.locator('section#start-anywhere').scrollIntoViewIfNeeded()
  await expect(page).toHaveURL('/notion/introduction')
  await expect(page.getByRole('progressbar', { name: 'Progression' })).toHaveAttribute('aria-valuenow', '6')
})

test('advances a diagram step by step while scrolling', async ({ page }) => {
  await page.goto('/notion/circuit')
  const drawing = page.getByRole('img', { name: /Une ampoule en haut/ })
  await expect(drawing).toHaveAttribute('data-step', '0')
  const progress = page.getByRole('progressbar', { name: 'Progression' })
  // One screen per step, as a snapped swipe would land (WebKit does not snap after a scripted scroll).
  const scrollToStep = (index: number) =>
    page.locator('#closing-the-loop').evaluate((diagram: HTMLElement, step) => {
      const scroller = diagram.closest('[data-notion]')!.parentElement!
      scroller.scrollTo(0, diagram.offsetTop + step * scroller.clientHeight)
    }, index)
  await scrollToStep(0)
  await expect(progress).toHaveAttribute('aria-valuenow', '3')
  await scrollToStep(1)
  await expect(drawing).toHaveAttribute('data-step', '1')
  await expect(progress).toHaveAttribute('aria-valuenow', '3')
  await scrollToStep(2)
  await expect(drawing).toHaveAttribute('data-step', '2')
  await expect(progress).toHaveAttribute('aria-valuenow', '3')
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
  await expect(page.getByText("Cette poussée s'appelle la")).toBeInViewport()
})
