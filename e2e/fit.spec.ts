import { readFileSync } from 'node:fs'
import { expect, test } from '@playwright/test'

// The smallest phone the app is made for: whatever a scene holds, it fits there, under the progress bar.
test.use({ viewport: { width: 360, height: 640 } })

const ORDER = JSON.parse(readFileSync('src/lib/content/notions.json', 'utf8')) as string[]

// One sweep of the whole course, on the iPhone only: the screen size is set here, whatever the device.
test('fits every scene of every notion on the smallest screen', async ({ page }, { project }) => {
  test.skip(project.name !== 'mobile-ios', 'one phone is enough')
  test.setTimeout(120_000)
  const problems: string[] = []
  for (const slug of ORDER) {
    await page.goto(`/notion/${slug}`)
    const sections = page.locator(`[data-notion="${slug}"] > section`)
    await expect(sections.first()).toBeAttached()
    for (let i = 0; i < (await sections.count()); i++) {
      problems.push(...(await sections.nth(i).evaluate(overflowsOf)))
    }
  }
  expect(problems).toEqual([])
})

// What sticks out of the screen in a scene, once scrolled to it with its notes open and its question answered: above the header, below the
// bottom, past the sides. Runs in the page.
async function overflowsOf(section: HTMLElement): Promise<string[]> {
  for (const note of section.querySelectorAll('details')) note.open = true
  // A question answered, so its explanation shows too.
  section.querySelector<HTMLInputElement>('form input')?.click()
  section.querySelector<HTMLButtonElement>('form button[type="submit"]')?.click()
  section.scrollIntoView({ block: 'start' })
  // Opening a note refits the scene on its toggle event, a task later.
  await new Promise((done) => setTimeout(done, 300))
  // Measured from the top of the scene, as tall as the sheet it is read in: the scroll may still move as other notions
  // join around.
  const origin = section.getBoundingClientRect().top
  const scroller = section.parentElement!.parentElement!
  const sheetTop = scroller.getBoundingClientRect().top
  const top = (document.querySelector('[data-sheet] header')?.getBoundingClientRect().bottom ?? sheetTop) - sheetTop
  const room = scroller.clientHeight
  const sticky = section.querySelector<HTMLElement>('.sticky')
  // A diagram: its drawing and the captions stacked under it; anything else: every piece of content.
  const pieces = sticky
    ? [...sticky.children]
    : [...section.querySelectorAll('p, a, label, input, output, summary, svg')].filter(
        (element) => !element.closest('.sr-only'),
      )
  const out = pieces.flatMap((element) => {
    const rect = element.getBoundingClientRect()
    if (rect.width === 0 && rect.height === 0) return []
    const box = { left: rect.left, right: rect.right, top: rect.top - origin, bottom: rect.bottom - origin }
    const inside = box.top >= top - 1 && box.bottom <= room + 1 && box.left >= -1 && box.right <= innerWidth + 1
    return inside
      ? []
      : [
          `${section.id}: <${element.tagName.toLowerCase()}> ${element.textContent.slice(0, 40)} ${String(Math.round(box.top))}-${String(Math.round(box.bottom))} under ${String(Math.round(top))}`,
        ]
  })
  const drawing = sticky?.firstElementChild?.getBoundingClientRect().height ?? Infinity
  return drawing < 120 ? [...out, `${section.id}: drawing squeezed to ${String(Math.round(drawing))}px`] : out
}
