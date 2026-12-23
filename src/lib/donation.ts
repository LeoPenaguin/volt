// Calls for donations: where they lead, where they are allowed, and how often they come back. A donation unlocks
// nothing in the app, so nothing comes back from the payment.
import { Capacitor } from '@capacitor/core'

// ponytail: placeholder until Volt's Ko-fi page exists; fill it in before turning the calls on anywhere.
export const DONATION_URL = 'https://ko-fi.com/<a-remplir>'

// Stores frame links to donations (Google Play, App Store): one switch per platform. The web is only the dev server
// and the tests.
const DONATIONS_BY_PLATFORM = { web: true, ios: true, android: true }
export const DONATIONS_ENABLED = DONATIONS_BY_PLATFORM[Capacitor.getPlatform() as keyof typeof DONATIONS_BY_PLATFORM]

const DAY_MS = 86_400_000
const BANNER_HIDDEN_DAYS = 30
// ponytail: localStorage survives restarts, but iOS may clear it when the phone runs out of room, bringing the banner
// back early; @capacitor/preferences if that matters.
const BANNER_KEY = 'volt:donation-banner-hidden'
const CARD_KEY = 'volt:donation-card-seen'

export function bannerHidden(): boolean {
  return Date.now() - Number(localStorage.getItem(BANNER_KEY)) < BANNER_HIDDEN_DAYS * DAY_MS
}

export function hideBanner(): void {
  localStorage.setItem(BANNER_KEY, String(Date.now()))
}

// Once a day at most, counted in the reader's own days.
export function cardDue(): boolean {
  return localStorage.getItem(CARD_KEY) !== new Date().toDateString()
}

export function markCardSeen(): void {
  localStorage.setItem(CARD_KEY, new Date().toDateString())
}

// The position of the last card of a row, in a grid of two columns where a card apart fills a row of its own: placed
// after half a row, it leaves the other half empty.
export function lastOfRow(cards: { apart?: boolean }[], row: number): number {
  let halves = 0
  for (const [index, card] of cards.entries()) {
    const start = card.apart ? Math.ceil(halves / 2) * 2 : halves
    if (start >= row * 2) return index - 1
    halves = start + (card.apart ? 2 : 1)
  }
  return cards.length - 1
}
