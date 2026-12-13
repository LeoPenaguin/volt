# Moteur de présentations

Une présentation n'est pas codée à la main : elle est décrite en données, comme une suite de scènes. Le moteur gère le scroll, les transitions, la progression et les badges.

## Description des scènes

Chaque notion est décrite dans `src/lib/content/notions.ts` (titre, résumé, scènes). Les types de scène sont dans `src/lib/blocks/types.ts` ; seul `title` existe pour l'instant (texte et note en marge facultative). L'exemple ci-dessous montre la direction pour les blocs à venir :

```ts
scenes: [
  { id: 'intro', type: 'title', text: "Qu'est-ce qu'un volt ?" },
  { id: 'pipe', type: 'diagram', steps: ['empty', 'water', 'pressure'] },
  { id: 'try', type: 'slider', variable: 'voltage', min: 0, max: 12 },
  { id: 'quiz', type: 'question', choices: [/* ... */] },
  { id: 'wave', type: 'custom', component: 'AlternatingWave' },
]
```

Les identifiants et les clés sont en anglais (c'est du code), les textes affichés en français.

## Ce que fait le moteur aujourd'hui

- `src/lib/engine/Presentation.svelte` affiche les scènes l'une sous l'autre, chacune de la hauteur de l'écran, avec un défilement qui s'arrête à chaque scène (`scroll-snap`).
- La scène courante est celle qui occupe plus de 60 % de l'écran (`IntersectionObserver`) : elle fait avancer la barre de progression et l'annonce « Scène X sur N » aux lecteurs d'écran.
- Chaque scène porte son identifiant comme ancre : `/notion/introduction#two-operations` ouvre directement ce passage.
- Le moteur ne connaît pas les blocs : la page lui passe un snippet qui rend chaque scène.
- Pas encore : sauvegarde de la progression, badges, scènes qui s'arrêtent pour une interaction, animations (GSAP arrivera avec le premier bloc animé).

## Trois étages

1. **Le moteur** : scroll, enchaînement des scènes, sauvegarde de la progression (locale pour le MVP), déclenchement des badges. Écrit une fois.
2. **Les blocs réutilisables**, communs à toutes les notions :
   - titre
   - schéma animé par étapes
   - curseur (une variable qui fait réagir le schéma)
   - question (quiz court, retour immédiat)
   - avant / après
   - compteur
   - calculette (deux valeurs entrées, la troisième calculée)
   - note en marge (encart repliable)
   - mini-atelier (petit plateau avec un circuit simple à manipuler)
3. **Les blocs sur mesure** : composants propres à une notion (par exemple l'onde du courant alternatif). Sortie de secours pour ne pas tout faire rentrer dans des cases.

## Règles de conception

- Une scène = une idée = un écran (`100dvh`). Deux ou trois phrases au maximum, c'est l'image qui explique.
- Le scroll fait avancer la scène. Certaines scènes s'arrêtent pour une interaction, puis le scroll reprend.
- Chaque scène a un identifiant stable, pour permettre les liens directs vers un passage précis.
- Les blocs sont paramétrables et thémables, pour varier le rendu d'une notion à l'autre tout en partageant le code.

## Glossaire

- Un fichier central de termes : identifiant, libellé, définition en une phrase, illustration de l'analogie, scène qui l'explique (notion + identifiant de scène).
- Dans les textes, `[[tension]]` devient automatiquement un mot cliquable qui ouvre la fiche du terme.
- Le même fichier génère la page Lexique de l'onglet Référence.

## Mouvement et capteurs

- Parallaxe au tilt via l'orientation du téléphone. Sur iOS, l'accès aux capteurs demande une autorisation : la demander dans le contexte (premier cours), pas à l'ouverture.
- Le réglage `prefers-reduced-motion` coupe la parallaxe et calme les animations.
- Voir les règles de performance dans `CLAUDE.md`.

## Mini-atelier et atelier complet

Le mini-atelier est un bloc comme les autres. L'atelier virtuel complet (hors MVP) en sera la version libre : même moteur de rendu et de simulation, plateau ouvert. Pour la simulation de circuit, s'appuyer sur un moteur existant plutôt que d'en écrire un.
