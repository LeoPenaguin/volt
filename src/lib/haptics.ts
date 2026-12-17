// Haptic feedback, one meaning per feel, like the effects of the backdrop (docs/03-direction-artistique.md). Only in
// the apps: on the web, iPhones cannot vibrate and Android does it too roughly to tell the feels apart.
import { Capacitor } from '@capacitor/core'
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics'

const FEELS = {
  // One notch further: a new scene, a new step, a new choice.
  tick: () => Haptics.selectionChanged(),
  // A light touch answered: a card or a note opens, a ripple starts under the finger.
  touch: () => Haptics.impact({ style: ImpactStyle.Light }),
  // Something shows up in a drawing: a lamp lights, water arrives, a floor is added.
  appear: () => Haptics.impact({ style: ImpactStyle.Medium }),
  // Something goes away: a lamp goes out, the flow stops or thins.
  disappear: () => Haptics.impact({ style: ImpactStyle.Light }),
  // A border crossed: into another notion.
  boundary: () => Haptics.impact({ style: ImpactStyle.Heavy }),
  // A notion read to its end.
  done: () => Haptics.notification({ type: NotificationType.Success }),
  // Danger: a short circuit, things getting out of hand.
  danger: () => Haptics.notification({ type: NotificationType.Warning }),
}

export type Feel = keyof typeof FEELS

export function feel(name: Feel): void {
  if (!Capacitor.isNativePlatform()) return
  // A phone without a vibrator, or with vibrations turned off, refuses: nothing to do about it.
  FEELS[name]().catch(() => undefined)
}
