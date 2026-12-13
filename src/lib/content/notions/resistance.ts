import type { Notion } from '../notions.ts'

export const resistance: Notion = {
  slug: 'resistance',
  title: 'La résistance (ohm)',
  summary: 'Ce qui freine le courant, comme un tuyau plus ou moins étroit.',
  scenes: [
    {
      id: 'brake',
      type: 'title',
      text: 'Tout ce que le [[courant]] traverse le freine un peu. Ce frein s’appelle la [[resistance|résistance]].',
    },
    {
      id: 'narrow-pipe',
      type: 'diagram',
      diagram: 'narrowing',
      label: 'Un tuyau vertical où passent des gouttes, puis rétréci en son milieu, où il en passe moins.',
      steps: [
        'Un tuyau large : l’eau passe en masse.',
        'Le même tuyau, rétréci en son milieu. À poussée égale, il passe beaucoup moins d’eau. Ce rétrécissement, c’est la résistance.',
      ],
    },
    {
      id: 'ohm',
      type: 'title',
      text: 'La résistance se mesure en [[ohm|ohms]], notés Ω. Un fil de cuivre en a presque zéro. Le filament d’une ancienne ampoule, plusieurs centaines.',
    },
    {
      id: 'heat',
      type: 'title',
      text: 'Freiner le courant produit de la chaleur. Un grille-pain, un radiateur, une bouilloire : un fil qui résiste y chauffe exprès.',
    },
    {
      id: 'conductors',
      type: 'title',
      text: 'Le cuivre résiste peu : c’est un [[conducteur]]. Le plastique, le verre, l’air résistent énormément : ce sont des [[isolant|isolants]]. Un câble, c’est du cuivre dans du plastique.',
    },
    {
      id: 'limit',
      type: 'title',
      text: 'Une résistance sert aussi à limiter le courant. Sans elle, une petite [[led|LED]] branchée sur une pile grille en un instant.',
      note: {
        label: 'La formule',
        text: 'Résistance = tension ÷ courant. En symboles : R = U ÷ I. La même que pour [le courant](courant#what-sets-it), retournée.',
      },
      home: 'Voir les notions',
    },
  ],
}
