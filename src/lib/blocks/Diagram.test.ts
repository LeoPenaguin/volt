import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test } from 'vitest'
import Diagram from './Diagram.svelte'

const STEPS = ['Un tuyau vide.', "Le tuyau est plein d'eau.", "L'eau circule."]

async function renderDiagram() {
  return render(Diagram, { props: { diagram: 'water-pipe', label: 'Un tuyau en boucle', steps: STEPS } })
}

test('draws the named diagram', async () => {
  await renderDiagram()
  await expect.element(page.getByRole('img', { name: 'Un tuyau en boucle' })).toBeInTheDocument()
})

test('lists one caption per step, in order', async () => {
  await renderDiagram()
  await expect.element(page.getByRole('listitem').nth(2)).toHaveTextContent("L'eau circule.")
})

test('moves to the step whose caption is scrolled to', async () => {
  await renderDiagram()
  const drawing = page.getByRole('img', { name: 'Un tuyau en boucle' })
  await expect.element(drawing).toHaveAttribute('data-step', '0')
  page.getByText("L'eau circule.").element().scrollIntoView({ block: 'center' })
  await expect.element(drawing).toHaveAttribute('data-step', '2')
  await expect.element(page.getByTestId('flow')).toHaveStyle({ animationPlayState: 'running' })
})
