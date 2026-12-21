import { expect, test, type Page } from '@playwright/test'

// Down to the third row of tiles, then into the course of its first tile.
async function openFromThirdRow(page: Page) {
  // Once the page runs: before, a tile is a plain link that loads the course anew.
  await page.goto('/', { waitUntil: 'networkidle' })
  const tile = page.locator('main li').nth(5).getByRole('link')
  await tile.evaluate((element) => {
    element.scrollIntoView({ block: 'center' })
  })
  const scrolled = await page.evaluate(() => scrollY)
  expect(scrolled).toBeGreaterThan(0)
  await tile.click()
  const sheet = page.getByRole('dialog')
  await expect(sheet).toBeVisible()
  return { tile, sheet, scrolled }
}

async function expectHomeWhereLeft(page: Page, scrolled: number) {
  await expect(page).toHaveURL('/')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  expect(await page.evaluate(() => scrollY)).toBe(scrolled)
}

test('opens a course in a sheet over the home page, which keeps still underneath', async ({ page }) => {
  const { sheet, scrolled } = await openFromThirdRow(page)
  await expect(sheet).toHaveAttribute('aria-modal', 'true')
  await expect(sheet).toBeFocused()
  await expect(page.locator('main')).toHaveAttribute('inert')
  await expect(page.locator('html')).toHaveCSS('overflow', 'hidden')
  expect(await page.evaluate(() => scrollY)).toBe(scrolled)
})

test('closes with the cross, back where the home page was, the focus on the tile', async ({ page }) => {
  const { tile, scrolled } = await openFromThirdRow(page)
  await page.getByRole('link', { name: 'Fermer le cours' }).click()
  await expectHomeWhereLeft(page, scrolled)
  await expect(tile).toBeFocused()
})

test('closes with Escape', async ({ page }) => {
  const { scrolled } = await openFromThirdRow(page)
  await page.keyboard.press('Escape')
  await expectHomeWhereLeft(page, scrolled)
})

test('closes with the system Back', async ({ page }) => {
  const { scrolled } = await openFromThirdRow(page)
  await page.goBack()
  await expectHomeWhereLeft(page, scrolled)
})

test('closes when its header is dragged down', async ({ page }) => {
  const { sheet, scrolled } = await openFromThirdRow(page)
  const box = (await sheet.locator('header').boundingBox())!
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await page.mouse.down()
  await page.mouse.move(box.x + box.width / 2, box.y + 400, { steps: 10 })
  await page.mouse.up()
  await expectHomeWhereLeft(page, scrolled)
})

test('keeps the home page where it was through a reload of the course', async ({ page }) => {
  const { scrolled } = await openFromThirdRow(page)
  await page.reload({ waitUntil: 'networkidle' })
  await expect(page.getByRole('dialog')).toBeVisible()
  expect(await page.evaluate(() => scrollY)).toBe(scrolled)
  await page.getByRole('link', { name: 'Fermer le cours' }).click()
  await expectHomeWhereLeft(page, scrolled)
})

test('opens a course address with the home page underneath', async ({ page }) => {
  await page.goto('/notion/tension')
  await expect(page.getByRole('dialog', { name: 'La tension (volt)' })).toBeVisible()
  // Out of the accessibility tree while the sheet is open: inert.
  await expect(page.locator('main h1')).toHaveText('Volt')
})
