import { afterEach, expect, test } from 'vitest'
import { fit, MIN_FIT } from './fit.ts'

const cleanups: (() => void)[] = []

afterEach(() => {
  cleanups.splice(0).forEach((cleanup) => {
    cleanup()
  })
  document.body.replaceChildren()
})

// A box of a fixed height, with padding, holding content whose text shrinks with --fit.
function mount(lines: number, height = 300) {
  const box = document.createElement('div')
  box.style.cssText = `height: ${String(height)}px; padding: 20px 0; box-sizing: border-box`
  const content = document.createElement('div')
  content.style.cssText = 'font-size: calc(40px * var(--fit, 1)); line-height: 1'
  content.innerHTML = Array.from({ length: lines }, () => '<p style="margin: 0">line</p>').join('')
  box.append(content)
  document.body.append(box)
  cleanups.push(fit(content))
  return { box, content }
}

const fitOf = (content: HTMLElement) => Number(content.style.getPropertyValue('--fit'))

test('leaves content that fits at its own size', async () => {
  const { content } = mount(3)
  await expect.poll(() => content.style.getPropertyValue('--fit')).toBe('1')
})

test('shrinks content taller than the room its box leaves, just enough to fit', async () => {
  const { content } = mount(8)
  await expect.poll(() => content.scrollHeight).toBeLessThanOrEqual(260)
  expect(fitOf(content)).toBeLessThan(1)
  expect(fitOf(content)).toBeGreaterThanOrEqual(MIN_FIT)
})

test('stops shrinking at its limit, however much content there is', async () => {
  const { content } = mount(40)
  await expect.poll(() => fitOf(content)).toBe(MIN_FIT)
})

test('fits again when a note inside opens', async () => {
  const { content } = mount(5)
  const note = document.createElement('details')
  note.innerHTML = '<summary>note</summary><p style="margin: 0">one</p><p style="margin: 0">two</p>'
  content.append(note)
  await expect.poll(() => content.style.getPropertyValue('--fit')).toBe('1')
  note.open = true
  await expect.poll(() => fitOf(content)).toBeLessThan(1)
})

test('fits again when its box changes size', async () => {
  const { box, content } = mount(5, 400)
  await expect.poll(() => content.style.getPropertyValue('--fit')).toBe('1')
  box.style.height = '200px'
  await expect.poll(() => fitOf(content)).toBeLessThan(1)
})

test('takes the content itself as the box when it has no parent', () => {
  const content = document.createElement('div')
  cleanups.push(fit(content))
  expect(content.style.getPropertyValue('--fit')).toBe('')
})
