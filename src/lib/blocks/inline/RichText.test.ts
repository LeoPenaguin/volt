import { page } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import { expect, test } from 'vitest'
import RichText from './RichText.svelte'

async function renderText(text: string) {
  return render(RichText, { props: { text } })
}

test('turns a glossary term into a button that names it', async () => {
  await renderText('Une [[volt|tension en volts]] suffit.')
  await expect.element(page.getByRole('button', { name: 'tension en volts' })).toBeVisible()
})

test('opens the card of the term cited in the text', async () => {
  await renderText('La [[tension]] pousse.')
  await page.getByRole('button', { name: 'tension' }).click()
  await expect.element(page.getByRole('dialog', { name: 'Tension' })).toBeVisible()
})

test('highlights marked words', async () => {
  const screen = await renderText('Il faut ==multiplier== et diviser.')
  expect(screen.container.querySelector('mark')?.textContent).toBe('multiplier')
})

test('sets words in bold and in italic', async () => {
  const screen = await renderText('**Jamais** les mains *mouillées*.')
  expect(screen.container.querySelector('strong')?.textContent).toBe('Jamais')
  expect(screen.container.querySelector('em')?.textContent).toBe('mouillées')
})

test('reads a value with its unit in full', async () => {
  await renderText('Une pile : {1,5 V}.')
  await expect.element(page.getByText('1,5 V')).toBeVisible()
  await expect.element(page.getByText('1,5 volt', { exact: true })).toBeInTheDocument()
})

test('links to a scene of another notion', async () => {
  await renderText('Voir [le circuit](tension#water-loop).')
  await expect
    .element(page.getByRole('link', { name: 'le circuit' }))
    .toHaveAttribute('href', '/notion/tension#water-loop')
})

test('leaves no stray space around inline components', async () => {
  const screen = await renderText('[[volt|Volt]], [[watt]].')
  expect(screen.container.textContent).toBe('Volt, watt.')
})
