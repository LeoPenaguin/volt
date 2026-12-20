import { describe, expect, test } from 'vitest'
import { isKnownUnit, parseRichText, spokenValue } from './richText'

describe('parseRichText', () => {
  test('keeps plain text as one segment', () => {
    expect(parseRichText('Le courant circule.')).toEqual([{ type: 'text', text: 'Le courant circule.' }])
  })

  test('reads a glossary term, shown as written or under another form', () => {
    expect(parseRichText('La [[tension]] et les [[volt|volts]]')).toEqual([
      { type: 'text', text: 'La ' },
      { type: 'term', term: 'tension', label: 'tension' },
      { type: 'text', text: ' et les ' },
      { type: 'term', term: 'volt', label: 'volts' },
    ])
  })

  test('reads highlighted words', () => {
    expect(parseRichText('==multiplier== suffit')).toEqual([
      { type: 'emphasis', tag: 'mark', text: 'multiplier' },
      { type: 'text', text: ' suffit' },
    ])
  })

  test('reads bold and italic words, bold first', () => {
    expect(parseRichText('**Toujours** *à peu près*')).toEqual([
      { type: 'emphasis', tag: 'strong', text: 'Toujours' },
      { type: 'text', text: ' ' },
      { type: 'emphasis', tag: 'em', text: 'à peu près' },
    ])
  })

  test('reads a value and its unit', () => {
    expect(parseRichText('{1,5 V}')).toEqual([{ type: 'value', amount: '1,5', unit: 'V' }])
    expect(parseRichText('{2\u202f300 W}')).toEqual([{ type: 'value', amount: '2\u202f300', unit: 'W' }])
  })

  test('reads a link to a scene of a notion', () => {
    expect(parseRichText('[le circuit](tension#water-loop).')).toEqual([
      { type: 'link', label: 'le circuit', notion: 'tension', scene: 'water-loop' },
      { type: 'text', text: '.' },
    ])
  })
})

describe('spokenValue', () => {
  test('reads the unit in the singular below 2', () => {
    expect(spokenValue('1,5', 'V')).toBe('1,5 volt')
  })

  test('reads the unit in the plural from 2 on', () => {
    expect(spokenValue('230', 'V')).toBe('230 volts')
  })

  test('falls back to the symbol for an unknown unit', () => {
    expect(spokenValue('3', 'lm')).toBe('3 lm')
  })
})

test('tells known units from unknown ones', () => {
  expect(isKnownUnit('Ω')).toBe(true)
  expect(isKnownUnit('lm')).toBe(false)
})
