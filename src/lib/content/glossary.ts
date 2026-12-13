// The central glossary: scene texts link to it with [[id]]. `explained` names the scene that explains the term.
export type Term = { label: string; definition: string; explained?: { notion: string; scene: string } }

export const TERMS: Record<string, Term> = {
  tension: {
    label: 'Tension',
    definition: 'La poussée qui fait circuler le courant dans un circuit. Elle se mesure en volts.',
    explained: { notion: 'tension', scene: 'push-is-voltage' },
  },
  volt: {
    label: 'Volt',
    definition: 'L’unité de la tension. Une pile en donne 1,5, une prise 230.',
    explained: { notion: 'tension', scene: 'push-is-voltage' },
  },
  circuit: {
    label: 'Circuit',
    definition: 'Une boucle fermée que le courant parcourt : il sort de la source, traverse l’appareil et y revient.',
    explained: { notion: 'circuit', scene: 'closing-the-loop' },
  },
  interrupteur: {
    label: 'Interrupteur',
    definition: 'Ce qui ouvre ou ferme la boucle d’un circuit. Ouvert, plus rien ne circule.',
    explained: { notion: 'circuit', scene: 'switch' },
  },
  courant: {
    label: 'Courant',
    definition: 'L’électricité qui circule dans un circuit. Il se mesure en ampères.',
    explained: { notion: 'courant', scene: 'what-flows' },
  },
  ampere: {
    label: 'Ampère',
    definition: 'L’unité du courant : la quantité d’électricité qui passe à chaque seconde.',
    explained: { notion: 'courant', scene: 'ampere' },
  },
  resistance: {
    label: 'Résistance',
    definition: 'Ce qui freine le courant, comme un tuyau plus ou moins étroit freine l’eau. Elle se mesure en ohms.',
  },
  watt: { label: 'Watt', definition: 'L’unité de la puissance : l’énergie utilisée à chaque seconde.' },
  hertz: { label: 'Hertz', definition: 'Le nombre d’allers-retours par seconde d’un courant alternatif.' },
}

// The lexicon order: alphabetical in French, accents ignored (« Ampère » before « Énergie » before « Fusible »).
export function sortedTerms(): [string, Term][] {
  return Object.entries(TERMS).sort(([, first], [, second]) => first.label.localeCompare(second.label, 'fr'))
}
