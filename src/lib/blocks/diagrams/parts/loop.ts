// The loop every circuit is drawn on, in a 400 × 440 drawing. It starts at the top right and turns the way the current
// goes: out of the + end on the right, up, through the lamp at the top, down the left, back into the battery.
export const LOOP =
  'M290,80 H110 A60,60 0 0 0 50,140 V320 A60,60 0 0 0 110,380 H290 A60,60 0 0 0 350,320 V140 A60,60 0 0 0 290,80 Z'
