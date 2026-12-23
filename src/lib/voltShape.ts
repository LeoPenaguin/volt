// Volt's signature shape, in a 100 × 100 box: two rounded halves side by side, the right one higher than the left, the
// picture of a voltage (a difference in height between two points). Never flipped nor tilted.

// How much higher the right half stands: 0 for level halves (a rounded square), SHAPE_STEP for the shape itself.
export const SHAPE_STEP = 26

const round = (value: number) => Math.round(value * 100) / 100

export function offsetPath(step: number): string {
  const depth = 30 - step
  const width = Math.sqrt(900 - depth * depth)
  const corner = round(70.5 - width)
  const turnX = round(70.5 - 0.7 * width)
  const turnY = round(23 - 0.7 * depth)
  return (
    `M24,${String(2 + step)}H${String(corner)}A9,9 0 0 0 ${String(turnX)},${String(turnY)}A21,21 0 0 1 70.5,2H76` +
    `A21,21 0 0 1 97,23V${String(77 - step)}A21,21 0 0 1 76,${String(98 - step)}H${String(round(100 - corner))}` +
    `A9,9 0 0 0 ${String(round(100 - turnX))},${String(round(100 - turnY))}A21,21 0 0 1 29.5,98H24` +
    `A21,21 0 0 1 3,77V${String(23 + step)}A21,21 0 0 1 24,${String(2 + step)}Z`
  )
}

export const VOLT_SHAPE = offsetPath(SHAPE_STEP)
