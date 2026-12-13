import type { Notion } from '../notions.ts'

export const safety: Notion = {
  slug: 'securite',
  title: 'Court-circuit et sécurité',
  summary: 'Le raccourci qui fait chauffer les fils, et ce qui protège les maisons et les corps.',
  scenes: [
    {
      id: 'shortcut',
      type: 'title',
      text: 'Un [[court-circuit]], c’est un raccourci. Le [[courant]] trouve un chemin qui ne le freine presque pas, et il s’y précipite.',
    },
    {
      id: 'short',
      type: 'diagram',
      diagram: 'short-circuit',
      label:
        'Une pile, une ampoule et des fils en boucle, avec un fusible sur le fil de gauche. Puis un fil qui contourne l’ampoule.',
      steps: [
        'Un circuit normal : le courant traverse l’ampoule, qui le freine. Elle s’allume.',
        'Un fil relie les deux côtés de l’ampoule. Le courant prend ce raccourci sans frein : il devient énorme, et les fils chauffent.',
        'Un [[fusible]] fond et ouvre la boucle. Tout s’arrête avant que les fils ne prennent feu.',
      ],
    },
    {
      id: 'why-huge',
      type: 'title',
      text: 'Pourquoi énorme ? Le courant dépend de ce qui pousse et de [ce qui freine](resistance#brake). Sans frein, plus rien ne le limite.',
      note: {
        label: 'La formule',
        text: 'Courant = tension ÷ résistance. Diviser par une résistance presque nulle donne un résultat gigantesque.',
      },
    },
    {
      id: 'protections',
      type: 'title',
      text: 'Les maisons sont protégées. Un [[disjoncteur]] coupe tout en cas de court-circuit. Un [[differentiel|différentiel]] coupe dès que du courant s’échappe, par exemple à travers un corps.',
    },
    {
      id: 'body',
      type: 'title',
      text: 'Le corps conduit le courant : mal, mais il conduit. Un courant de {30 mA} qui le traverse peut déjà être dangereux.',
    },
    {
      id: 'rules',
      type: 'title',
      text: 'Trois règles :\n==Débrancher== avant d’ouvrir un appareil.\n==Ne jamais toucher== un fil dénudé.\n==Garder l’eau loin== des prises.',
      note: {
        label: 'Et les piles ?',
        text: 'Une pile de {1,5 V} ne pousse pas assez fort pour traverser la peau : elle se manipule sans risque. Mais une batterie en court-circuit chauffe très fort, et peut prendre feu.',
      },
      home: 'Voir les notions',
    },
  ],
}
