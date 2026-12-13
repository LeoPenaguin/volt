import type { Notion } from '../notions.ts'

export const circuit: Notion = {
  slug: 'circuit',
  title: 'Le circuit',
  summary: 'Une boucle fermée : sans elle, rien ne circule.',
  scenes: [
    {
      id: 'a-loop',
      type: 'title',
      text: 'L’électricité ne sert que si elle fait le tour. Ce tour s’appelle un [[circuit]].',
    },
    {
      id: 'closing-the-loop',
      type: 'diagram',
      diagram: 'circuit',
      label:
        'Une ampoule en haut, une pile en bas, reliées par deux fils qui forment une boucle, avec un interrupteur sur le fil de droite.',
      steps: [
        'Une pile, une ampoule, des fils. Tant que la boucle reste ouverte, rien ne se passe.',
        'La boucle se ferme. Le [[courant]] sort de la pile, traverse l’ampoule et y revient : l’ampoule s’allume.',
        'Un [[interrupteur]] ouvre la boucle. Le courant s’arrête partout à la fois, et l’ampoule s’éteint.',
      ],
    },
    {
      id: 'switch',
      type: 'title',
      text: 'Un interrupteur ne « coupe » pas l’électricité : il ouvre la boucle. Celui d’une pièce fait exactement ça.',
    },
    {
      id: 'nothing-lost',
      type: 'title',
      text: 'Comme l’eau dans un tuyau fermé : rien ne se perd, tout fait le tour. Ce qui sort de la pile y revient.',
      note: {
        label: 'Et la pile, alors ?',
        text: 'Elle ne se vide pas de courant : elle perd peu à peu sa capacité à le pousser. Cette poussée, c’est [la tension](tension#push-is-voltage).',
      },
    },
    {
      id: 'two-wires',
      type: 'title',
      text: 'C’est pour ça qu’un câble d’appareil contient au moins deux fils : un pour l’aller, un pour le retour.',
      home: 'Voir les notions',
    },
  ],
}
