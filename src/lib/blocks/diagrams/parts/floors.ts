// The five layers of electronics, from the ground up, and where their floors stand in a 400 × 440 drawing.
export const FLOORS = ['Électrique', 'Électromécanique', 'Électronique', 'Numérique', 'Logiciel']
export const FLOOR_HEIGHT = 86 // px, gap included

export const middleOf = (floor: number) => 392 - floor * FLOOR_HEIGHT
