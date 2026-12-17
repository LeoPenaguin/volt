import { Capacitor } from '@capacitor/core'
import { ImpactStyle, NotificationType } from '@capacitor/haptics'
import { afterEach, expect, test, vi } from 'vitest'
import { feel } from './haptics.ts'

const plugin = vi.hoisted(() => ({
  selectionChanged: vi.fn(() => Promise.resolve()),
  impact: vi.fn(() => Promise.resolve()),
  notification: vi.fn(() => Promise.resolve()),
}))

vi.mock('@capacitor/haptics', async (original) => ({ ...(await original<object>()), Haptics: plugin }))

afterEach(() => {
  vi.restoreAllMocks()
  vi.clearAllMocks()
})

const inApp = () => vi.spyOn(Capacitor, 'isNativePlatform').mockReturnValue(true)

test('stays still on the web', () => {
  feel('danger')
  expect(plugin.notification).not.toHaveBeenCalled()
})

test('gives each feel its own vibration in the apps', () => {
  inApp()
  feel('tick')
  expect(plugin.selectionChanged).toHaveBeenCalled()
  for (const [name, style] of [
    ['touch', ImpactStyle.Light],
    ['appear', ImpactStyle.Medium],
    ['disappear', ImpactStyle.Light],
    ['boundary', ImpactStyle.Heavy],
  ] as const) {
    feel(name)
    expect(plugin.impact).toHaveBeenLastCalledWith({ style })
  }
  feel('done')
  expect(plugin.notification).toHaveBeenLastCalledWith({ type: NotificationType.Success })
  feel('danger')
  expect(plugin.notification).toHaveBeenLastCalledWith({ type: NotificationType.Warning })
})

test('lets a phone refuse to vibrate', async () => {
  inApp()
  plugin.impact.mockRejectedValueOnce(new Error('No vibrator'))
  expect(() => {
    feel('touch')
  }).not.toThrow()
  await Promise.resolve()
})
