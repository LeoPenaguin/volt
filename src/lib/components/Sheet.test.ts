import { createRawSnippet, mount, tick, unmount } from 'svelte'
import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test, vi } from 'vitest'
import Sheet from './Sheet.svelte'

const children = createRawSnippet(() => ({ render: () => '<p>Scene text</p>' }))
const above = createRawSnippet(() => ({ render: () => '<p>Volt</p>' }))

async function renderSheet({ rise = true, still = false } = {}) {
  const onclose = vi.fn()
  await render(Sheet, { props: { label: 'La tension', above, rise, still, onclose, children } })
  return onclose
}

const dialog = () => page.getByRole('dialog', { name: 'La tension' }).element() as HTMLElement
const cover = () => dialog().previousElementSibling as HTMLElement
const keyframesOf = (element: HTMLElement) =>
  element.getAnimations().flatMap((animation) => (animation.effect as KeyframeEffect).getKeyframes())

test('is a modal dialog named after the course, and takes the focus', async () => {
  await renderSheet()
  expect(dialog()).toHaveAttribute('aria-modal', 'true')
  expect(document.activeElement).toBe(dialog())
})

test('asks to close on Escape', async () => {
  const onclose = await renderSheet()
  dialog().dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
  expect(onclose).not.toHaveBeenCalled()
  dialog().dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
  expect(onclose).toHaveBeenCalledOnce()
})

test('covers the page behind it with its ground colour and what goes above, and closes when that is tapped', async () => {
  const onclose = await renderSheet()
  expect(cover()).toHaveTextContent('Volt')
  expect(cover()).toHaveStyle({ backgroundColor: 'rgb(18, 17, 16)', backdropFilter: 'none', filter: 'none' })
  cover().click()
  expect(onclose).toHaveBeenCalledOnce()
})

test('slides up from below as the page behind fades out', async () => {
  await renderSheet()
  // Svelte holds the first frame, then plays the whole way.
  const transforms = () => keyframesOf(dialog()).map(({ transform }) => transform)
  await expect.poll(transforms).toContain('translateY(0px)')
  expect(transforms()).toContain(`translateY(${String(dialog().offsetHeight)}px)`)
  expect(keyframesOf(cover())).not.toHaveLength(0)
})

test('only fades in when motion is reduced', async () => {
  await renderSheet({ still: true })
  const [first] = keyframesOf(dialog())
  expect(first).toMatchObject({ opacity: '0' })
  expect(first.transform).toBeUndefined()
})

test('is drawn in place when the page opens on it', async () => {
  await renderSheet({ rise: false })
  expect(dialog().getAnimations()).toHaveLength(0)
  expect(cover().getAnimations()).toHaveLength(0)
})

test('plays its way out, the page behind fading back in, before it goes', async () => {
  const target = document.body.appendChild(document.createElement('div'))
  const props = { label: 'La tension', above, rise: false, still: false, onclose: vi.fn(), children }
  const gone = unmount(mount(Sheet, { target, props }), { outro: true })
  await tick()
  await expect.poll(() => keyframesOf(dialog()).length).toBeGreaterThan(0)
  expect(keyframesOf(cover())).not.toHaveLength(0)
  await gone
  expect(target.childElementCount).toBe(0)
  target.remove()
})
