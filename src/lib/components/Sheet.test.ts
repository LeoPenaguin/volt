import { createRawSnippet } from 'svelte'
import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test, vi } from 'vitest'
import Sheet from './Sheet.svelte'

const children = createRawSnippet(() => ({
  render: () => '<div><header>Course name</header><p>Scene text</p></div>',
}))

async function renderSheet(still = false) {
  const onclose = vi.fn()
  await render(Sheet, { props: { label: 'La tension', rise: true, still, onclose, children } })
  const sheet = page.getByRole('dialog', { name: 'La tension' }).element() as HTMLElement
  // Settled in place: the way in is not what these tests look at.
  for (const animation of sheet.getAnimations()) animation.finish()
  return { sheet, onclose }
}

const dialog = () => page.getByRole('dialog').element() as HTMLElement

const keyframesOf = (animation: Animation) => (animation.effect as KeyframeEffect).getKeyframes()

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))

function press(target: Element, y: number) {
  target.dispatchEvent(new PointerEvent('pointerdown', { clientY: y, bubbles: true }))
}

function moveTo(y: number) {
  window.dispatchEvent(new PointerEvent('pointermove', { clientY: y }))
}

function release() {
  window.dispatchEvent(new PointerEvent('pointerup'))
}

test('is a modal dialog named after the course, and takes the focus', async () => {
  const { sheet } = await renderSheet()
  expect(sheet).toHaveAttribute('aria-modal', 'true')
  expect(document.activeElement).toBe(sheet)
})

test('asks to close on Escape', async () => {
  const { onclose } = await renderSheet()
  await page.getByText('Scene text').click()
  dialog().dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
  expect(onclose).not.toHaveBeenCalled()
  dialog().dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
  expect(onclose).toHaveBeenCalledOnce()
})

test('slides up from below on the way in', async () => {
  await render(Sheet, { props: { label: 'La tension', rise: true, still: false, onclose: vi.fn(), children } })
  // Svelte holds the first frame, then plays the whole way.
  const transforms = () =>
    dialog()
      .getAnimations()
      .flatMap((animation) => keyframesOf(animation).map(({ transform }) => transform))
  await expect.poll(transforms).toContain('translateY(0px)')
  expect(transforms()).toContain(`translateY(${String(dialog().offsetHeight)}px)`)
})

test('is drawn in place when the page opens on it', async () => {
  await render(Sheet, { props: { label: 'La tension', rise: false, still: false, onclose: vi.fn(), children } })
  expect(dialog().getAnimations()).toHaveLength(0)
})

test('only fades in when motion is reduced', async () => {
  await render(Sheet, { props: { label: 'La tension', rise: true, still: true, onclose: vi.fn(), children } })
  const frames = keyframesOf(dialog().getAnimations()[0])
  expect(frames[0]).toMatchObject({ opacity: '0' })
  expect(frames[0].transform).toBeUndefined()
})

test('follows the finger dragging its header down, and closes past a third of its height', async () => {
  const { sheet, onclose } = await renderSheet()
  press(page.getByText('Course name').element(), 100)
  moveTo(110)
  await wait(50)
  moveTo(80)
  expect(sheet.style.transform).toBe('translateY(0px)')
  await wait(50)
  moveTo(100 + sheet.offsetHeight / 2)
  await wait(50)
  moveTo(101 + sheet.offsetHeight / 2)
  expect(sheet.style.transform).toBe(`translateY(${String(1 + sheet.offsetHeight / 2)}px)`)
  release()
  expect(onclose).toHaveBeenCalledOnce()
})

test('closes on a quick flick down, however short', async () => {
  const { onclose } = await renderSheet()
  press(page.getByText('Course name').element(), 100)
  moveTo(140)
  release()
  expect(onclose).toHaveBeenCalledOnce()
})

test('springs back in place after a short, slow drag', async () => {
  const { sheet, onclose } = await renderSheet()
  press(page.getByText('Course name').element(), 100)
  await wait(50)
  moveTo(110)
  await wait(50)
  moveTo(115)
  window.dispatchEvent(new PointerEvent('pointercancel'))
  expect(onclose).not.toHaveBeenCalled()
  expect(sheet.style.transform).toBe('')
  expect(keyframesOf(sheet.getAnimations().at(-1)!)[0].transform).toBe('translateY(15px)')
})

test('leaves a drag that starts below the header to the scenes', async () => {
  const { sheet, onclose } = await renderSheet()
  press(page.getByText('Scene text').element(), 300)
  moveTo(600)
  release()
  sheet.dispatchEvent(new PointerEvent('pointerdown', { clientY: 0 }))
  moveTo(600)
  expect(sheet.style.transform).toBe('')
  expect(onclose).not.toHaveBeenCalled()
})
