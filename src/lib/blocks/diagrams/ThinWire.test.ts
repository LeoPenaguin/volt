import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test } from 'vitest'
import ThinWire from './ThinWire.svelte'

const LABEL = 'Le dessin'

async function renderAt(step: number, playing = true) {
  return render(ThinWire, { props: { step, playing, label: LABEL } })
}

test('describes the drawing to screen readers', async () => {
  await renderAt(0)
  await expect.element(page.getByRole('img', { name: LABEL })).toBeInTheDocument()
})

test('keeps both wires cold without a current', async () => {
  await renderAt(0)
  await expect.element(page.getByTestId('glow')).toHaveStyle({ opacity: '0' })
  await expect.element(page.getByTestId('current')).toHaveStyle({ opacity: '0', animationPlayState: 'paused' })
})

test('makes the thin wire glow once the current flows', async () => {
  await renderAt(1)
  await expect.element(page.getByTestId('glow')).toHaveStyle({ opacity: '1' })
  await expect.element(page.getByTestId('current')).toHaveStyle({ opacity: '1', animationPlayState: 'running' })
  await expect.element(page.getByText('fil fin : chaud')).toBeInTheDocument()
  await expect.element(page.getByText('gros fil', { exact: true })).toBeInTheDocument()
})

test('says the thick wire stays cold', async () => {
  await renderAt(2)
  await expect.element(page.getByText('gros fil : froid')).toBeInTheDocument()
})
