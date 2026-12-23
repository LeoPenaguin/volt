import { createRawSnippet } from 'svelte'
import { render } from 'vitest-browser-svelte'
import { expect, test, vi } from 'vitest'
import { offsetPath, VOLT_SHAPE } from '#lib/voltShape.ts'
import VoltShape from './VoltShape.svelte'

const motion = vi.hoisted(() => ({ reduced: false }))
vi.mock('svelte/motion', async (original) => ({
  ...(await original<object>()),
  prefersReducedMotion: {
    get current() {
      return motion.reduced
    },
  },
}))

const pathOf = (container: HTMLElement) => container.querySelector('path')!

test('draws the signature shape, hidden from screen readers', async () => {
  const { container } = await render(VoltShape, { fill: 'fill-foreground', class: 'size-24' })
  expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true')
  expect(pathOf(container)).toHaveAttribute('d', VOLT_SHAPE)
  expect(container.querySelector('text')).toBeNull()
})

test('holds two-digit numbers within the shape', async () => {
  expect(await document.fonts.load('700 41px "Space Grotesk Variable"')).not.toHaveLength(0)
  const { container } = await render(VoltShape, { fill: 'fill-foreground', text: '13', class: 'size-48' })
  const path = pathOf(container)
  // The ink of the digits, as the shape sets them: Space Grotesk 700, 41 units, centred on 50, baseline at 64.4.
  const ctx = document.createElement('canvas').getContext('2d')!
  ctx.font = `700 41px ${getComputedStyle(container.querySelector('text')!).fontFamily}`
  ctx.textAlign = 'center'
  for (const number of ['10', '11', '12', '13']) {
    const ink = ctx.measureText(number)
    const [left, right] = [50 - ink.actualBoundingBoxLeft, 50 + ink.actualBoundingBoxRight]
    const [top, bottom] = [64.4 - ink.actualBoundingBoxAscent, 64.4 + ink.actualBoundingBoxDescent]
    for (const [x, y] of [
      [left, top],
      [right, top],
      [left, bottom],
      [right, bottom],
    ]) {
      expect(path.isPointInFill(new DOMPoint(x, y)), `${number} at ${String(x)}, ${String(y)}`).toBe(true)
    }
  }
})

test('lays what it holds in its middle', async () => {
  const children = createRawSnippet(() => ({ render: () => '<i>heart</i>' }))
  const { container } = await render(VoltShape, { fill: 'fill-foreground', class: 'size-24', children })
  const shape = container.firstElementChild!.getBoundingClientRect()
  const heart = container.querySelector('i')!.getBoundingClientRect()
  expect(heart.left + heart.width / 2).toBeCloseTo(shape.left + shape.width / 2, 0)
  expect(heart.top + heart.height / 2).toBeCloseTo(shape.top + shape.height / 2, 0)
})

test('rises from level halves to its step once on screen', async () => {
  const { container } = await render(VoltShape, { fill: 'fill-foreground', class: 'size-24', rise: true })
  const path = pathOf(container)
  expect(path).toHaveAttribute('d', offsetPath(0))
  await vi.waitFor(() => {
    expect(path.getAttribute('d')).not.toBe(offsetPath(0))
  })
  await vi.waitFor(() => {
    expect(path).toHaveAttribute('d', VOLT_SHAPE)
  })
})

test('stops rising when it is removed on the way', async () => {
  const { container, unmount } = await render(VoltShape, { fill: 'fill-foreground', class: 'size-24', rise: true })
  await vi.waitFor(() => {
    expect(pathOf(container).getAttribute('d')).not.toBe(offsetPath(0))
  })
  await unmount()
  // A frame left waiting would throw on the path gone.
  await new Promise((resolve) => setTimeout(resolve, 100))
})

test('waits off screen before it rises', async () => {
  const { container, unmount } = await render(VoltShape, {
    fill: 'fill-foreground',
    class: 'mt-[200vh] size-24',
    rise: true,
  })
  await new Promise((resolve) => setTimeout(resolve, 100))
  expect(pathOf(container)).toHaveAttribute('d', offsetPath(0))
  await unmount()
})

test('stands at its step at once under reduced motion', async () => {
  motion.reduced = true
  const { container } = await render(VoltShape, { fill: 'fill-foreground', class: 'size-24', rise: true })
  expect(pathOf(container)).toHaveAttribute('d', VOLT_SHAPE)
  motion.reduced = false
})
