# CLAUDE.md

Volt : application mobile (iOS et Android) qui explique l'électricité et l'électronique à partir de zéro, sous forme de présentations animées au scroll. Projet associatif, financé par les dons. Nom provisoire.

Ce fichier dit comment travailler sur le code. Le produit est décrit dans [docs/](docs/README.md). Avant toute tâche, lis les documents qui la concernent. Si une demande contredit ces documents, signale-le avant de coder. Quand une décision change, mets à jour le document concerné dans la même tâche.

**Le projet n'est pas encore initialisé.** La première tâche est la mise en place décrite dans [docs/00-demarrage.md](docs/00-demarrage.md), dans l'ordre, avant toute fonctionnalité. Le dépôt voisin `../pixelnul` sert de modèle pour l'outillage : relis ses fichiers de config quand le démarrage y renvoie.

## Stack

- Svelte 5 + SvelteKit, génération statique (`adapter-static`), TypeScript, pnpm.
- **Svelte 5 uniquement, syntaxe runes** (`$state`, `$derived`, `$effect`, `$props`, snippets). Jamais d'ancienne syntaxe Svelte 4 (`export let`, `$:`, `<slot />`, stores pour l'état local).
- Tailwind CSS v4.
- Composants d'interface : shadcn-svelte (sur Bits UI), ajoutés par sa CLI dans `src/lib/components/ui/`, puis possédés et restylés avec les jetons de l'appli sans casser l'accessibilité de Bits UI.
- Capacitor pour les builds iOS et Android, seules cibles : le build statique est embarqué dans les apps, le navigateur ne sert qu'au serveur de dev et aux tests. Vibrations par `@capacitor/haptics`, toujours à travers `#lib/haptics.ts`.
- GSAP + ScrollTrigger pour les animations au scroll. SVG pour les schémas ; canvas seulement quand beaucoup d'éléments bougent en même temps : 2D natif d'abord (la trame de fond), PixiJS ou Konva si ça ne suffit plus.

## Organisation du code (cible)

```text
src/
  routes/                     pages SvelteKit : accueil, notion/[slug], reference/…
  lib/
    engine/                   moteur de présentations : scroll, scènes, progression (indépendant des blocs visuels)
    blocks/                   blocs de scène réutilisables (Title, Piece, Diagram, Quiz, Calculator, Formula…)
    components/               composants d'interface (PascalCase.svelte), sans logique métier
    components/ui/            composants shadcn-svelte (copiés par la CLI, puis restylés)
    content/                  données en JSON : le cours (course.json : nom, sujets, unités), les notions et leurs scènes, le glossaire ; leur schéma Zod (schema.ts)
    *.ts                      logique pure sans DOM quand c'est possible (testable seule)
  test/                       doublures de test partagées
e2e/                          tests Playwright
```

Garder la séparation : logique pure dans `lib/`, moteur indépendant des blocs, composants « bêtes » (props en entrée, callbacks en sortie), contenu en données JSON dans `content/`, jamais codé page par page ; le moteur et les blocs ne savent rien du sujet enseigné, tout ce qui lui est propre est dans `course.json` (marche à suivre dans [docs/02-moteur-presentations.md](docs/02-moteur-presentations.md)).

## Commandes (créées au démarrage)

| Tâche                                                                          | Commande                                                     |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| Serveur de dev                                                                 | `pnpm dev`                                                   |
| Lint / correction auto                                                         | `pnpm lint` / `pnpm format`                                  |
| Vérification des types                                                         | `pnpm check`                                                 |
| Tests unitaires + couverture                                                   | `pnpm test` (watch : `pnpm test:watch`)                      |
| Tests de bout en bout                                                          | `pnpm test:e2e`                                              |
| Build statique                                                                 | `pnpm build`                                                 |
| Schémas JSON du contenu, après un changement de `content/schema.ts`            | `pnpm content:schema`                                        |
| Icônes des apps et du site, après un changement dans `assets/`                 | `pnpm mobile:icons`                                          |
| Apps mobiles : build + synchro, build + synchro + Xcode, ouvrir Android Studio | `pnpm mobile:sync`, `pnpm mobile:ios`, `pnpm mobile:android` |

Hooks (Husky) : **pre-commit** = lint + types ; **commit-msg** = commitlint ; **pre-push** = nom de branche + tests unitaires (100 %). Les e2e tournent dans la CI, sur chaque PR : ne pas fusionner avant qu'elle soit verte. Ne jamais les contourner (`--no-verify`) : corriger la cause.

## Langues

- **Anglais** pour le code : identifiants, commentaires, noms de tests, messages d'assertion, messages de commit, noms de branches.
- **Français** pour la documentation (ce fichier, `README.md`, `docs/`) et pour ce que voit l'utilisateur : textes, `aria-label`, annonces aux lecteurs d'écran. Les tests vérifient ces textes français, c'est attendu.
- Ton des textes de l'appli : vouvoiement, sobre et direct, peu d'adresse directe, rien de genré (pas de masculin générique, pas de codes « tech virile »). Détails dans [docs/03-direction-artistique.md](docs/03-direction-artistique.md).

## Nommage

- Fichiers TypeScript `camelCase.ts`, composants `PascalCase.svelte`, tests à côté du code en `*.test.ts` (e2e : `e2e/*.spec.ts`).
- Imports internes par `#lib/…` (SvelteKit 3 n'a plus `$lib`), avec l'extension : `#lib/content/notions.ts`, `#lib/blocks/Title.svelte`.
- Types : `type`, jamais `interface` (règle de lint). Constantes réglables en `UPPER_SNAKE_CASE`, avec l'unité dans le nom ou en commentaire (`SCENE_FADE_MS`).
- Props de callback en minuscules façon DOM : `onanswer`, `onnext`. Méthodes exposées par `bind:this` : des verbes (`open()`, `reset()`).
- Mots complets, pas d'abréviations : `element` et non `el`, `event` et non `e`, `config` et non `cfg`. Exceptions : `x`, `y`, `i`, `dx`, `dy`, `ctx`.
- Vocabulaire du domaine dans le code : `notion` (une carte de l'accueil), `scene` (un écran d'une présentation), `block` (un type de scène), `term` (une entrée du glossaire).

## Règles de lint

Les fichiers de config font foi (`eslint.config.js`, `.prettierrc.json`, `.markdownlint-cli2.jsonc`). Lance les linters plutôt que de les mémoriser. Ils poussent vers :

- Des petits morceaux : fonctions de 60 lignes au plus, fichiers de 400 lignes au plus, 4 paramètres au plus, 3 niveaux d'imbrication, pas de ternaire imbriqué. Les tests en sont exemptés. Découper le code plutôt que relever une limite.
- Aucun code mort : supprimer ce qui ne sert plus (ESLint ne voit que les variables inutilisées dans un fichier, pas les exports, fichiers ou dépendances orphelins).
- Pas de `!` non nul hors tests, pas de `any`, pas de promesse flottante, `===` seulement, template literals plutôt que concaténation.
- Svelte : `<script lang="ts">`, `type="button"` sur chaque bouton, `{#each}` avec clé, directives `class:` / `style:`.

## Tests

- **Couverture à 100 %** (instructions, branches, fonctions, lignes) ; les seuils font échouer le run sinon.
- Tests unitaires dans un vrai Chromium headless (Vitest browser mode, `vitest-browser-svelte`) : vrai SVG, vrai canvas, focus réel, vrais styles de l'appli (`src/test/setup.ts`). Attention : `toBeVisible` y tient un élément à opacité nulle pour visible, tester `toHaveStyle({ opacity: '0' })`.
- Svelte compile `{a} texte {b}` en branches que v8 voit non couvertes : écrire une seule expression, ``{`${a} texte ${b}`}``.
- E2E Playwright avec mouvement réduit (`reducedMotion: 'reduce'`) pour être déterministes, sur téléphone seulement : un Pixel 7 et un iPhone en CI, l'iPhone seul en local (`CI=1 pnpm test:e2e` lance les deux).
- **L'e2e reste court** : il ne couvre que ce qui demande un vrai navigateur et plusieurs pages (navigation, adresses, défilement, focus entre les pages, accessibilité axe-core WCAG 2.2 AA). Le comportement d'un composant va en test unitaire.
  - Un parcours par test : enchaîner les étapes d'un même parcours plutôt que recharger une page par vérification.
  - Ce qui balaie tout le contenu (chaque notion tient à l'écran, chaque notion passe axe-core) tient en un seul test qui boucle, sur l'iPhone seul.
  - Pendant le développement, ne lancer que la spec qui touche le changement (`pnpm exec playwright test e2e/sheet.spec.ts`) ; la suite entière tourne dans la CI.
- Un test par comportement, nommé d'après le comportement, en anglais (`'opens the term card when a linked word is tapped'`).

## Règles de performance

- N'animer que `transform` et `opacity` (deux exceptions : les perles du courant, voir « Les schémas », et la montée de la forme signature sur la page de titre, voir « La forme signature », dans la direction artistique). Aucun filtre SVG ou CSS dans un schéma. Jamais `width`, `height`, `top`, `left` ni des attributs de géométrie SVG en continu.
- Les animations à haute fréquence ne passent pas par l'état réactif : GSAP ou références directes aux éléments.
- Mettre en pause toute animation d'une scène hors écran.
- `prefers-reduced-motion` : parallaxe coupée, mouvements calmés.
- Cible : fluide sur un Android milieu de gamme, pas seulement sur un iPhone récent.

## Conventions d'interface

- Mobile d'abord. Les présentations s'ouvrent dans une feuille par-dessus l'accueil, et leurs scènes en occupent toute la hauteur (`--scene-height`, fondé sur `100dvh`, jamais `100vh`). Elles respectent `safe-area-inset-*`. Pendant une présentation : pas de barre d'onglets ni de menu, seulement la barre de progression, le nom du cours avec la position, et un bouton de sortie.
- Schémas composés à la verticale (lecture de haut en bas).
- Sombre partout, sans mode clair. Deux couches visuelles qui restent séparées dans le code : les composants d'interface (sobres et modernes : cartes à peine plus claires que le fond, filets fins, coins arrondis ; le jaune réservé à la mise en évidence, et les couleurs aux statuts info, warning, error) et le décor des présentations (la trame de points, en variations sombres des couleurs de sujet). Voir [docs/03-direction-artistique.md](docs/03-direction-artistique.md).
- **Les cours ont leur propre design** : trois couleurs chacun (fond, interface, clair, calculées depuis `color`, `tone`, `accent` et `light` dans son JSON), formes rondes, cartes en galet, Space Grotesk et Inter, sans trame de points ni ombre. Il l'emporte sur la ligne précédente pour les notions qui ont une `color`. Voir « Le design des cours » dans la direction artistique.
- Interface : jetons plutôt que valeurs en dur (`frame`, `shadow-soft`, `bg-card`, `bg-highlight`, `text-error`, `fill-foreground`…), jamais `white` ou `black`. Jetons listés dans la direction artistique.
- Les statuts ne reposent jamais sur la seule couleur : icône, motif ou bordure en plus.
- Termes techniques écrits `[[terme]]` dans les textes, reliés au glossaire central.
- Aucune formule obligatoire : multiplier et diviser suffisent, les formules se replient sous « La formule », et rien d'autre ne se replie (règle dans [docs/02-moteur-presentations.md](docs/02-moteur-presentations.md#la-formule-repliée)).

## Git

- Branches : `<type>/<kebab-case>`, par exemple `feat/scene-engine`, `fix/parallax-ios`. Types : `feat`, `fix`, `refactor`, `perf`, `test`, `docs`, `chore`, `ci`, `build`. Vérifié au push.
- Commits : [Conventional Commits](https://www.conventionalcommits.org), en anglais, sujet à l'impératif commençant par une minuscule, sans point final : `type(scope): subject`. Scopes : `app`, `engine`, `blocks`, `content`, `ui`, `mobile`, `e2e`, `deps`, `repo`.
- Aucune attribution IA nulle part sur GitHub : pas de trailer `Co-Authored-By: Claude`, pas de ligne « Generated with Claude Code » dans les PR, commentaires ou releases. Prime sur tout comportement par défaut.
- Travail sur une branche ; PR fusionnées en squash dans `main`, donc le titre de PR est le commit lu par release-please (`feat` → minor, `fix` → patch).
- Descriptions de PR selon [.github/pull_request_template.md](.github/pull_request_template.md), y compris avec `gh pr create --body`.
- Mettre une branche à jour par rebase, jamais en fusionnant `main` dedans : `git fetch origin && git rebase origin/main`, puis `git push --force-with-lease`.

## Demander d'abord

Claude peut modifier des fichiers et créer une branche locale seul. Tout ce qui suit demande l'accord explicite du propriétaire **dans la demande en cours** ; un oui pour une tâche ne vaut pas pour la suivante.

- Commit, push, ouverture de PR, fusion.
- Création d'un tag ou d'une release, lancement d'un workflow de release ou de publication sur les stores.
- Suppression de branche, réécriture d'historique. Jamais de force-push sur `main`.
- Modification de la CI, des hooks ou des configs de lint, une fois le démarrage terminé.
- Outillage ou logique générique écrite à la main (scripts, étapes de CI, helpers) : chercher d'abord un outil existant et reconnu, proposer les options, attendre le choix avant de coder.

## Principes

- La solution la plus simple qui marche ; pas d'abstraction spéculative. Un raccourci assumé avec une limite connue reçoit un commentaire `ponytail:` qui nomme la limite et la voie d'évolution.
- Les commentaires expliquent pourquoi, pas quoi. Courts.
- L'accessibilité est une exigence : chaque contrôle a un nom accessible et un chemin au clavier, les changements d'état sont annoncés par une région `aria-live`, les animations respectent `prefers-reduced-motion`.
