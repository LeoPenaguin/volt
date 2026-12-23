import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { bannerHidden, cardDue, DONATIONS_ENABLED, hideBanner, lastOfRow, markCardSeen } from './donation.ts'

beforeEach(() => {
  localStorage.clear()
  vi.useFakeTimers()
  vi.setSystemTime(new Date(2026, 11, 23, 10))
})

afterEach(() => {
  vi.useRealTimers()
})

test('turns the calls on for the web', () => {
  expect(DONATIONS_ENABLED).toBe(true)
})

test('keeps the banner hidden for 30 days after it is hidden', () => {
  expect(bannerHidden()).toBe(false)
  hideBanner()
  vi.setSystemTime(new Date(2027, 0, 21, 9))
  expect(bannerHidden()).toBe(true)
  vi.setSystemTime(new Date(2027, 0, 22, 11))
  expect(bannerHidden()).toBe(false)
})

test('brings the card between two courses back once a day at most', () => {
  expect(cardDue()).toBe(true)
  markCardSeen()
  vi.setSystemTime(new Date(2026, 11, 23, 23, 59))
  expect(cardDue()).toBe(false)
  vi.setSystemTime(new Date(2026, 11, 24, 0, 1))
  expect(cardDue()).toBe(true)
})

test('finds the last card of a row, a card apart filling its own', () => {
  const half = {}
  const apart = { apart: true }
  expect(lastOfRow([apart, half, half, half], 2)).toBe(2)
  // After half a row, a card apart starts the next one.
  expect(lastOfRow([half, apart, half], 1)).toBe(0)
  expect(lastOfRow([half, apart, half], 2)).toBe(1)
  expect(lastOfRow([half], 2)).toBe(0)
})
