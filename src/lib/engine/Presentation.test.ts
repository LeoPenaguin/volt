import { createRawSnippet } from 'svelte'
import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test } from 'vitest'
import Presentation from './Presentation.svelte'

const SCENES = [{ id: 'first' }, { id: 'second' }, { id: 'third' }]

const scene = createRawSnippet((item: () => { id: string }) => ({
  render: () => `<p style="height: 100dvh">${item().id} scene</p>`,
}))

async function renderPresentation() {
  return render(Presentation, { props: { title: 'Test notion', scenes: SCENES, scene } })
}

test('renders every scene with its id as anchor', async () => {
  const screen = await renderPresentation()
  await expect.element(page.getByText('second scene')).toBeInTheDocument()
  expect(screen.container.querySelector('section#third')).not.toBeNull()
})

test('names the presentation with a heading', async () => {
  await renderPresentation()
  await expect.element(page.getByRole('heading', { level: 1, name: 'Test notion' })).toBeInTheDocument()
})

test('starts on the first scene', async () => {
  await renderPresentation()
  await expect.element(page.getByRole('progressbar', { name: 'Progression' })).toHaveAttribute('aria-valuenow', '1')
  await expect.element(page.getByText('Scène 1 sur 3')).toBeInTheDocument()
})

test('moves the progress forward when a scene is scrolled into view', async () => {
  const screen = await renderPresentation()
  screen.container.querySelector('section#third')!.scrollIntoView()
  await expect.element(page.getByRole('progressbar', { name: 'Progression' })).toHaveAttribute('aria-valuenow', '3')
  await expect.element(page.getByText('Scène 3 sur 3')).toBeInTheDocument()
})

test('offers a way out to the home page', async () => {
  await renderPresentation()
  await expect.element(page.getByRole('link', { name: 'Quitter la présentation' })).toHaveAttribute('href', '/')
})
