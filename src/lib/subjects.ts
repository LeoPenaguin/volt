// One colour per subject, for the decor of the presentations: the dots take it muted with ink, the background behind
// them darker still. A scene about several subjects shows several colours. See docs/03-direction-artistique.md.
export const SUBJECT_COLORS = {
  voltage: '#ff5a1f',
  current: '#2340ff',
  resistance: '#7b2ff7',
  power: '#ff3d9a',
  energy: '#3ddc84',
  frequency: '#00c2c7',
  danger: '#e4003a',
  neutral: '#8a867d', // a warm grey: paper would stand out far more than the colours
} as const satisfies Record<string, `#${string}`>

export type Subject = keyof typeof SUBJECT_COLORS
