import { page, userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test, vi } from 'vitest'
import { feel } from '#lib/haptics.ts'
import { formatAmount } from '#lib/calculator.ts'
import Calculator from './Calculator.svelte'

// The real feels, watched: on the web they do nothing.
vi.mock('#lib/haptics.ts', { spy: true })

const QUANTITIES = [
  { label: 'Tension', unit: 'V', value: 230 },
  { label: 'Courant', unit: 'A', value: 10 },
  { label: 'Puissance', unit: 'W', value: 2300 },
]

async function renderCalculator() {
  await render(Calculator, { props: { quantities: QUANTITIES } })
}

test('calculates the product of the two starting values', async () => {
  await renderCalculator()
  const status = page.getByRole('status')
  await expect.element(status.getByText(`${formatAmount(2300)} W = 230 V × 10 A`)).toBeInTheDocument()
  await expect
    .element(status.getByText(`${formatAmount(2300)} watts égale 230 volts fois 10 ampères`))
    .toBeInTheDocument()
  await expect.element(page.getByRole('textbox', { name: 'Puissance (W)' })).not.toBeInTheDocument()
})

test('updates the result while a value is typed', async () => {
  await renderCalculator()
  await page.getByRole('textbox', { name: 'Courant (A)' }).fill('2')
  await expect
    .element(page.getByRole('status').getByText('460 watts égale 230 volts fois 2 ampères'))
    .toBeInTheDocument()
})

test('divides once another quantity is picked, keeping the value calculated so far', async () => {
  await renderCalculator()
  await page.getByRole('textbox', { name: 'Courant (A)' }).fill('2')
  await page.getByRole('radio', { name: 'Courant' }).click({ force: true })
  await expect.element(page.getByRole('textbox', { name: 'Puissance (W)' })).toHaveValue('460')
  await expect
    .element(page.getByRole('status').getByText('2 ampères égale 460 watts divisé par 230 volts'))
    .toBeInTheDocument()
})

test('says when the values give no result', async () => {
  await renderCalculator()
  await page.getByRole('textbox', { name: 'Tension (V)' }).fill('')
  await expect.element(page.getByRole('status').getByText('Pas de résultat avec ces valeurs.')).toBeInTheDocument()
  await page.getByRole('radio', { name: 'Tension' }).click({ force: true })
  await expect.element(page.getByRole('textbox', { name: 'Tension (V)' })).not.toBeInTheDocument()
})

test('picks the quantity to calculate from the keyboard', async () => {
  await renderCalculator()
  await page.getByRole('radio', { name: 'Puissance' }).click({ force: true })
  await userEvent.keyboard('{ArrowLeft}')
  await expect.element(page.getByRole('radio', { name: 'Courant' })).toBeChecked()
})

test('feels a notch when another quantity is picked', async () => {
  await renderCalculator()
  await page.getByText('Courant').click()
  expect(feel).toHaveBeenCalledWith('tick')
})
