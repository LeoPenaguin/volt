import { readFileSync } from 'node:fs'
import { expect, test } from '@playwright/test'
import type { Notion } from '../src/lib/content/schema.ts'
import { expectNoWcagViolation } from './a11y'

// Read from the files: notions.ts lists them with Vite, which Playwright does not run.
const read = (path: string): unknown => JSON.parse(readFileSync(`src/lib/content/${path}`, 'utf8'))
const ORDER = read('notions.json') as string[]
const NOTIONS = ORDER.map((slug) => read(`notions/${slug}.json`) as Notion)

for (const { slug, title, scenes } of NOTIONS) {
  test(`reads the notion « ${title} » to its end without a WCAG 2.2 AA violation`, async ({ page }) => {
    await page.goto(`/notion/${slug}`)
    await expectNoWcagViolation(page)
    // Its last scene: the next notion follows in the same scroll.
    await page.locator(`[data-notion="${slug}"] > section`).last().scrollIntoViewIfNeeded()
    // The file holds every scene but the title page.
    const progress = page.getByRole('progressbar', { name: 'Progression' })
    await expect(progress).toHaveAttribute('aria-valuenow', String(scenes.length + 1))
    await expectNoWcagViolation(page)
  })
}
