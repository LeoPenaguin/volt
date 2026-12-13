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
    explained: { notion: 'resistance', scene: 'brake' },
  },
  ohm: {
    label: 'Ohm',
    definition: 'L’unité de la résistance, notée Ω. Plus il y a d’ohms, plus le courant est freiné.',
    explained: { notion: 'resistance', scene: 'ohm' },
  },
  conducteur: {
    label: 'Conducteur',
    definition: 'Une matière qui laisse bien passer le courant, comme le cuivre ou l’eau salée.',
    explained: { notion: 'resistance', scene: 'conductors' },
  },
  isolant: {
    label: 'Isolant',
    definition: 'Une matière qui bloque presque tout le courant, comme le plastique, le verre ou l’air sec.',
    explained: { notion: 'resistance', scene: 'conductors' },
  },
  led: {
    label: 'LED',
    definition:
      'Une petite lampe électronique qui éclaire beaucoup en consommant peu. Elle ne supporte qu’un faible courant.',
  },
  puissance: {
    label: 'Puissance',
    definition: 'L’énergie qu’un appareil utilise à chaque seconde. C’est la tension multipliée par le courant.',
    explained: { notion: 'puissance', scene: 'each-second' },
  },
  watt: {
    label: 'Watt',
    definition: 'L’unité de la puissance : l’énergie utilisée à chaque seconde.',
    explained: { notion: 'puissance', scene: 'each-second' },
  },
  energie: {
    label: 'Énergie',
    definition:
      'Ce qu’un appareil a utilisé au total : sa puissance multipliée par le temps. Elle se compte en wattheures.',
    explained: { notion: 'energie', scene: 'total' },
  },
  wattheure: {
    label: 'Wattheure',
    definition: 'L’unité d’énergie : un watt pendant une heure. Notée Wh.',
    explained: { notion: 'energie', scene: 'watt-hour' },
  },
  kilowattheure: {
    label: 'Kilowattheure',
    definition: 'Mille wattheures, notés kWh. L’unité de la facture d’électricité.',
    explained: { notion: 'energie', scene: 'kilowatt-hour' },
  },
  continu: {
    label: 'Continu',
    definition: 'Un courant qui circule toujours dans le même sens, comme celui d’une pile ou d’une batterie.',
    explained: { notion: 'continu-alternatif', scene: 'direction' },
  },
  alternatif: {
    label: 'Alternatif',
    definition:
      'Un courant qui change de sens sans arrêt, comme celui des prises : cinquante allers-retours par seconde en Europe.',
    explained: { notion: 'continu-alternatif', scene: 'direction' },
  },
  'court-circuit': {
    label: 'Court-circuit',
    definition: 'Un raccourci sans frein pour le courant. Il devient énorme et fait chauffer les fils.',
    explained: { notion: 'securite', scene: 'short' },
  },
  fusible: {
    label: 'Fusible',
    definition: 'Un fil fin qui fond quand le courant devient trop fort, et ouvre ainsi le circuit.',
    explained: { notion: 'securite', scene: 'short' },
  },
  disjoncteur: {
    label: 'Disjoncteur',
    definition: 'Un interrupteur automatique qui coupe le courant quand il devient trop fort. Il se réarme d’un geste.',
    explained: { notion: 'securite', scene: 'protections' },
  },
  differentiel: {
    label: 'Différentiel',
    definition:
      'Un dispositif qui coupe le courant dès qu’une partie s’échappe du circuit, par exemple à travers un corps.',
    explained: { notion: 'securite', scene: 'protections' },
  },
  hertz: {
    label: 'Hertz',
    definition: 'Le nombre d’allers-retours par seconde d’un courant alternatif.',
    explained: { notion: 'continu-alternatif', scene: 'hertz' },
  },
}

// The lexicon order: alphabetical in French, accents ignored (« Ampère » before « Énergie » before « Fusible »).
export function sortedTerms(): [string, Term][] {
  return Object.entries(TERMS).sort(([, first], [, second]) => first.label.localeCompare(second.label, 'fr'))
}
