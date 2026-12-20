import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test } from 'vitest'
import Piece from './Piece.svelte'
import type { Piece as Content } from '#lib/content/schema.ts'

async function renderPiece(piece: Content) {
  return render(Piece, { props: { piece } })
}

const fontSizeOf = (element: Element) => parseFloat(getComputedStyle(element).fontSize)

test('sets a heading and a paragraph straight on the backdrop', async () => {
  await renderPiece({ kind: 'heading', text: 'Trois règles' })
  await renderPiece({ kind: 'text', text: 'Avant tout.' })
  await expect.element(page.getByRole('heading', { name: 'Trois règles' })).not.toHaveClass('frame')
  await expect.element(page.getByText('Avant tout.')).not.toHaveClass('frame')
})

test('sizes headings and paragraphs from small to very large, a heading larger than a paragraph', async () => {
  const sizes = await Promise.all(
    (['s', 'xl'] as const).flatMap((size) => [
      renderPiece({ kind: 'heading', text: `Titre ${size}`, size }),
      renderPiece({ kind: 'text', text: `Texte ${size}`, size }),
    ]),
  ).then(() => ['Titre s', 'Titre xl', 'Texte s', 'Texte xl'].map((text) => fontSizeOf(page.getByText(text).element())))
  const [smallHeading, largeHeading, smallText, largeText] = sizes
  expect(largeHeading).toBeGreaterThan(smallHeading)
  expect(largeText).toBeGreaterThan(smallText)
  expect(smallHeading).toBeGreaterThan(smallText)
})

test('groups pieces in a card', async () => {
  await renderPiece({ kind: 'card', pieces: [{ kind: 'text', text: 'Débrancher.' }] })
  const card = page.getByText('Débrancher.').element().parentElement
  expect(card?.classList.contains('frame')).toBe(true)
})

test('offers a side note, the answers to a question and a calculator', async () => {
  await renderPiece({ kind: 'note', label: 'Et les piles ?', text: 'Sans risque.' })
  await renderPiece({
    kind: 'quiz',
    choices: [{ text: 'Oui.', correct: true }, { text: 'Non.' }],
    explanation: 'Bien vu.',
  })
  await renderPiece({
    kind: 'calculator',
    quantities: [
      { label: 'Tension', unit: 'V', value: 230 },
      { label: 'Courant', unit: 'A', value: 10 },
      { label: 'Puissance', unit: 'W', value: 2300 },
    ],
  })
  await expect.element(page.getByText('Et les piles ?')).toBeVisible()
  await expect.element(page.getByText('Calculer')).toBeVisible()
  await page.getByText('Oui.').click()
  await page.getByRole('button', { name: 'Valider' }).click()
  await expect.element(page.getByText('Bien vu.')).toBeVisible()
})
