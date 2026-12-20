import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test, vi } from 'vitest'
import Poster from './Poster.svelte'

const IMAGE = { name: 'pump', alt: 'Une pompe' }

test('sets its lines as a large title, and the strips smaller, in pills', async () => {
  await render(Poster, { lines: [{ text: 'mot', strip: true }, { text: 'Le titre' }] })
  const sizeOf = (text: string) =>
    parseFloat(getComputedStyle(page.getByText(text, { exact: true }).element()).fontSize)
  expect(sizeOf('Le titre')).toBe(40)
  expect(sizeOf('mot')).toBe(20)
})

test('brings the photo in when the poster comes on screen, and again after it left', async () => {
  const screen = await render(Poster, { lines: [{ text: 'Titre' }], image: IMAGE })
  const photo = page.getByRole('img', { name: 'Une pompe' })
  await expect.element(photo).toHaveStyle({ opacity: '1' })
  screen.container.style.display = 'none'
  await vi.waitFor(() => {
    expect(photo.query()?.closest('.on') ?? null).toBeNull()
    expect(screen.container.querySelector('.on')).toBeNull()
  })
  screen.container.style.display = ''
  await expect.element(photo).toHaveStyle({ opacity: '1' })
})

test.for(['circle', 'burst', 'slab'] as const)('lays a %s behind the photo', async (shape) => {
  const { container } = await render(Poster, { lines: [{ text: 'Titre' }], image: { ...IMAGE, shape } })
  expect(container.querySelector('svg')!.querySelectorAll(shape === 'circle' ? 'circle' : 'path')).toHaveLength(1)
})

test('adds a text, a note and a way back under the title', async () => {
  const note = { label: 'Une note', text: 'Le détail' }
  await render(Poster, { lines: [{ text: 'Titre' }], text: 'Une phrase.', note, home: 'Voir les notions' })
  await expect.element(page.getByText('Une phrase.')).toBeVisible()
  await expect.element(page.getByText('Une note')).toBeVisible()
  await expect.element(page.getByRole('link', { name: 'Voir les notions' })).toBeVisible()
})

test('keeps its full size when its last line holds a value', async () => {
  const { container } = await render(Poster, { lines: [{ text: 'Titre' }], image: IMAGE, text: 'Environ {3,7 V}.' })
  container.style.height = '100dvh'
  const content = container.querySelector<HTMLElement>('.h-full')!
  await vi.waitFor(() => {
    expect(content.style.getPropertyValue('--fit')).toBe('1')
  })
})
