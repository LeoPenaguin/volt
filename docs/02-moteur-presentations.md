# Moteur de présentations

Une présentation n'est pas codée à la main : elle est décrite en données, comme une suite de scènes. Le moteur gère le scroll, les transitions, la progression et les badges.

## Description des scènes

Le contenu est écrit en JSON, sans toucher au code, dans `src/lib/content/`. Le moteur et les blocs ne savent rien du sujet enseigné : un autre cours (la musique, par exemple) est un autre jeu de ces fichiers.

- `course.json` : ce qui rend le cours propre à son sujet. Son nom (dans les titres des pages), l'écran de fin (`end` : `title` et `text`), ses sujets avec leur couleur (`"voltage": "#ff5a1f"`, cités par la trame des scènes) et ses unités avec leur nom lu (`"V": ["volt", "volts"]`, pour les valeurs `{1,5 V}`) ;
- `notions/<slug>.json` : une notion par fichier, nommé d'après son slug (titre, résumé, image de la carte, scènes) ;
- `notions.json` : l'ordre des cartes de l'accueil, une liste de slugs ;
- `glossary.json` : les termes du glossaire.

Six types de scène existent : `title` (texte, formule repliée facultative, fond de points), `poster` (affiche, voir plus bas), `slide` (scène composée librement, voir plus bas), `calculator` (calculette), `quiz` (questionnaire) et `diagram` (schéma animé par étapes, cité par son nom : `"diagram": "water-pipe"`). Les schémas restent des composants Svelte ; le JSON ne fait que les nommer.

```json
{
  "$schema": "../notion.schema.json",
  "slug": "tension",
  "title": "La tension (volt)",
  "summary": "Ce qui pousse le courant, vu à travers un circuit d'eau.",
  "scenes": [
    { "id": "what-pushes", "type": "title", "text": "…", "backdrop": { "subjects": ["voltage"] } },
    { "id": "water-loop", "type": "diagram", "diagram": "water-pipe", "label": "…", "steps": ["…", "…"] }
  ]
}
```

### La carte de l'accueil

- Image : `"cover": { "diagram": "circuit", "step": 1 }` montre un schéma, figé à l'étape citée (à partir de 0). Sans `cover`, la carte montre le numéro du cours sur la forme signature, comme sa page de titre.
- Temps moyen : calculé depuis le contenu (`src/lib/content/readingTime.ts`), jamais écrit à la main. Le temps compte 200 mots par minute, formules comprises, 4 secondes par écran, 15 par questionnaire et 20 par calculette, arrondi à la minute. Ce sont des estimations, à ajuster avec de vraies lectures.

### Un cours à part

`"apart": true` sort une notion de la suite numérotée : sa carte prend les deux colonnes de la grille, avec un point d'interrogation sur la forme signature à la place du numéro, et les autres cours ne la comptent pas. Elle garde sa place dans `notions.json` et dans le défilement. Seul « Pourquoi Volt ? » (`a-propos.json`) s'en sert.

### Le schéma

- La forme des fichiers est décrite une seule fois, avec Zod, dans `src/lib/content/schema.ts` : les types du code en découlent.
- `pnpm content:schema` en écrit les schémas JSON (`course.schema.json`, `notion.schema.json`, `glossary.schema.json`), que chaque fichier cite par `$schema`. L'éditeur complète alors les clés et les valeurs permises, affiche leur description et souligne les erreurs ; un agent peut valider ses fichiers avec.
- Les tests de contenu (`src/lib/content/notions.test.ts`) valident chaque fichier contre le schéma, et échouent si les schémas JSON ne suivent plus `schema.ts` : relancer alors `pnpm content:schema`.
- Zod ne sert qu'aux tests et à l'éditeur : l'appli charge les fichiers sans les revalider, donc sans l'embarquer.

### Ajouter une notion

1. Créer `src/lib/content/notions/<slug>.json`, sur le modèle d'une notion existante.
2. Ajouter son slug dans `notions.json`, à sa place dans la grille.
3. Ajouter les termes nouveaux dans `glossary.json`, les sujets ou unités nouveaux dans `course.json` (puis `pnpm content:schema`, qui en tire les valeurs permises).
4. Lancer `pnpm vitest run src/lib/content` : schéma, termes, unités, liens, calculs et identifiants uniques y sont vérifiés.

Un nouveau type de scène ou un nouveau schéma animé demande du code : un bloc ou un composant de `src/lib/blocks/`, puis sa forme dans `schema.ts` (et son nom dans `blocks/diagrams/names.ts` pour un schéma).

Les identifiants et les clés sont en anglais (c'est du code), les textes affichés en français.

## Ce que fait le moteur aujourd'hui

- La présentation s'ouvre dans une feuille (`src/lib/components/Sheet.svelte`) par-dessus l'accueil. Celui-ci est le layout du groupe de routes `src/routes/(home)/` : il reste monté, rendu `inert`, et son défilement est bloqué sans être touché (`html:has([data-sheet])`). Les liens qui ouvrent ou ferment un cours ne réinitialisent ni le défilement ni le focus (`data-sveltekit-reset="false"`). La croix revient en arrière dans l'historique si le cours a été ouvert depuis l'accueil, et sinon remplace le cours par l'accueil. À la fermeture, le focus revient sur la tuile touchée.
- `src/lib/engine/Presentation.svelte` remplit la boîte qui la contient. Il affiche les scènes l'une sous l'autre, chacune de la hauteur `--scene-height` (la feuille, ou l'écran à défaut), avec un défilement qui s'arrête à chaque scène (`scroll-snap`). Un geste, même fort, n'avance que d'un écran (`scroll-snap-stop: always`), étapes d'un schéma comprises.
- Toutes les notions se suivent dans ce même défilement, dans l'ordre de la grille : passer à la notion suivante ou revenir à la précédente, c'est un scroll de plus, comme entre deux scènes. `/notion/tension` ouvre la bande sur la notion tension ; la page prérendue ne contient qu'elle, les autres s'ajoutent autour une fois la page chargée, sans déplacer ce qui est à l'écran. L'adresse, le titre de l'onglet et le titre lu par les lecteurs d'écran suivent la notion à l'écran (sans navigation : un rechargement rouvre la notion en cours).
- Une scène peut être plus haute que l'écran (un schéma à trois étapes en fait trois). La scène courante est celle qui traverse le milieu de l'écran (`IntersectionObserver`, `src/lib/observeMiddle.ts`) : elle donne l'annonce « Scène X sur N » aux lecteurs d'écran.
- La barre de progression (`WaveProgress.svelte`) montre la place de la scène en cours dans la notion : « scène 3 sur 9 » la remplit aux trois neuvièmes. Les étapes d'un schéma ne la font pas avancer.
- Chaque scène porte son identifiant comme ancre : `/notion/introduction#two-operations` ouvre directement ce passage.
- Le moteur ne connaît pas les blocs : la page lui passe un snippet qui rend chaque scène.
- Une scène occupe exactement un écran, quel que soit son contenu : rien ne dépasse, ni sous la barre de progression, ni en bas, ni sur les côtés. Un contenu trop haut se réduit (`src/lib/fit.ts` : le texte principal descend jusqu'à la moitié de sa taille, les petits textes gardent la leur) ; une formule ouverte défile dans 40 % de l'écran au plus.
- Un test e2e (`e2e/fit.spec.ts`) ouvre chaque scène de chaque notion sur le plus petit téléphone visé (360 × 640), notes ouvertes, et échoue si quelque chose dépasse : une scène trop chargée est à couper en deux.
- Fin d'une notion : en bas de la dernière scène, dans son écran, une pastille « Cours suivant : … » nomme la notion qui suit, à ses couleurs. La toucher fait défiler en douceur jusqu'à elle (instantané en mouvement réduit) ; avant que la page tourne, c'est un simple lien. Chaque notion a le haut arrondi comme la feuille (`--sheet-radius`) : en passant de l'une à l'autre, la suivante monte comme une nouvelle carte, la précédente visible dans ses coins. Après la dernière notion, un écran de plus, aux couleurs de celle-ci : la fin pour l'instant, d'autres cours peut-être à venir, l'appel aux dons (`end` de `course.json`) et un bouton « Revenir à l'accueil », qui ferme comme la croix. La présentation le reçoit en snippet `end`.
- Une pause entre deux notions : la page peut passer au moteur un snippet `pause` et la notion qu'il suit (`pauseAfter`). La notion d'avant s'arrondit alors en bas au lieu de passer sous la suivante, et la pause s'insère entre les deux, avec 12 px de marge, comme un arrêt de plus (aimanté au milieu de l'écran) ; la pastille « Cours suivant » s'arrête d'abord sur elle. Elle ne sert qu'à l'appel aux dons, une fois par jour au plus, après la notion ouverte (dessous : rien ne bouge à l'écran). Le moteur n'en sait rien de plus.
- Les identifiants de scène sont uniques sur l'ensemble des notions, puisqu'elles partagent une page (vérifié par le test d'intégrité).
- Une scène qui pose ses propres arrêts (les étapes d'un schéma) n'en est pas un elle-même : WebKit laisse s'arrêter n'importe où dans une zone d'arrêt plus haute que l'écran, donc entre deux étapes.
- Derrière les scènes, une trame de points (`src/lib/engine/DotField.svelte`) prend le fond de la scène courante : `backdrop` dans la description d'une scène titre ou calculette. Sans `backdrop`, le papier de la page.
- Pas encore : sauvegarde de la progression, badges, scènes qui s'arrêtent pour une interaction.

## La trame de fond

- Une scène titre ou calculette peut porter un fond : `backdrop: { subjects: ['voltage', 'current'], effects: { slope: 1, flow: 2 }, angle: 90, size: 1, burst: 'surge', restart: true }` (chaque effet avec son intensité). Seul `subjects` est obligatoire. Le sens des couleurs, des effets et des intensités est décrit dans [la direction artistique](03-direction-artistique.md#la-trame-de-fond-des-présentations).
- Le texte de la scène passe alors sur un cadre papier (`framed` du bloc titre), lisible sur le fond sombre ; la ligne « Cours suivant » a aussi un fond papier.
- Logique pure dans `src/lib/dotField.ts` (taille et position de chaque point à un instant donné, fondu d'un fond à l'autre), dessin dans `DotField.svelte` : un canvas 2D natif, une image par frame hors de l'état réactif, un tracé par bande de couleur plutôt qu'un par point.
- La boucle s'arrête dès que rien ne bouge (pas de trame à l'écran, ou mouvement réduit) et repart au changement de scène ; le navigateur la suspend déjà dans un onglet caché.
- Le moteur ne fait que passer le `backdrop` de la scène courante et les touchers : il ignore toujours les blocs.
- Pas encore : un changement de trame à chaque étape d'un schéma, pour faire écho à son animation.

## Le bloc schéma

- Récit au scroll : le dessin reste fixé en haut de l'écran, un écran de scroll par étape, avec un arrêt à chacune. L'étape courante est celle dont l'écran traverse le milieu de l'écran.
- Le dessin reste fixe. Les légendes forment une pile de cartes, toutes à la hauteur de la plus longue : la carte lue part sur la gauche, la suivante monte à sa place, et revenir en arrière la ramène. Atteindre au clavier un lien d'une légende cachée amène son étape.
- Les lecteurs d'écran lisent les légendes dans l'ordre ; le dessin porte une description (`label`).
- Chaque dessin est un composant SVG de `src/lib/blocks/diagrams/`, qui reçoit `step` et `playing` (faux hors écran : les animations en boucle se mettent en pause). Il est enregistré sous un nom dans `diagrams/index.ts`, que les scènes citent (`diagram: 'water-pipe'`).
- Passages entre étapes en transitions CSS sur `opacity` et `transform`. GSAP n'est pas encore installé : il viendra pour une animation liée en continu à la position du scroll.

## La calculette

- Une scène `calculator` : le texte de la scène, puis trois grandeurs liées par une multiplication (première × deuxième = troisième), avec leurs valeurs de départ.
- Le lecteur choisit la grandeur à calculer et tape les deux autres : selon son choix, la calculette multiplie ou divise. L'opération s'écrit en entier sous les champs (« 10 A = 2 300 W ÷ 230 V »), lue en toutes lettres par les lecteurs d'écran.
- Les champs acceptent la virgule et les espaces entre milliers. Sans résultat possible (champ vide, division par zéro), un message le dit.
- Le test d'intégrité vérifie les unités et que les valeurs de départ tombent juste.
- La scène tient dans un écran de téléphone : les deux champs sont côte à côte.

## L'affiche

Une scène `poster`, pour les moments forts. Son allure est décrite dans [la direction artistique](03-direction-artistique.md#lécran).

- `lines` : une à cinq lignes de quelques mots, sans balise. Elles forment un grand titre ; avec `"strip": true`, la ligne est plus petite, dans une pilule.
- `image`, facultative : `name` (un fichier de `src/lib/content/images/`, sans extension), `alt`, et `shape`, la forme derrière elle (`circle`, `burst` ou `slab`). Elle prend la place laissée par le texte.
- `text` et `formula`, facultatifs.
- Une notion peut porter `"color": "#ff5a1f"` : toutes ses scènes prennent cet aplat. `tone` dit si elle sert de fond (`bright`) ou de couleur vive sur un fond sombre (`deep`), `accent`, facultatif, fixe la seconde couleur (l'interface en `bright`, le fond en `deep`) et `light`, facultatif, la teinte claire.

## La slide

Une scène `slide` empile des pièces de haut en bas, dans `pieces` :

| Pièce        | Contenu                                                       | Rendu                                  |
| ------------ | ------------------------------------------------------------- | -------------------------------------- |
| `heading`    | `text`, `size` facultative (`l` par défaut)                   | titre posé sur le fond                 |
| `text`       | `text`, `size` facultative (`m` par défaut)                   | paragraphe posé sur le fond            |
| `card`       | `pieces` : des `heading`, `text` et `formula`                 | encadré qui les regroupe               |
| `formula`    | `text`                                                        | formule repliée                        |
| `quiz`       | `choices`, `explanation` (la question est le titre au-dessus) | réponses à toucher, puis l'explication |
| `calculator` | `quantities`                                                  | calculette                             |

- Les tailles suivent une échelle courte : `s`, `m`, `l`, `xl`. Un titre `s` reste plus grand qu'un paragraphe `s`.
- Comme les autres scènes, la slide tient dans un écran : ses titres et paragraphes rapetissent ensemble s'il le faut, et le test anti-débordement la vérifie. Une slide trop chargée devient illisible avant de déborder : mieux vaut la couper en deux.
- `backdrop` s'écrit comme pour une scène `title`. La première et la dernière scène d'une notion peuvent être des slides.
- Exemple : la scène `rules` de `securite.json`.

## Le questionnaire

- Une scène `quiz` : une question, de deux à six choix dont un seul bon (`{ "text": "…", "correct": true }`), une explication.
- Toucher un choix répond tout de suite, sans bouton « Valider » ni « Réessayer », et sans score : « Oui ! » ou « Non. », le choix touché et la bonne réponse marqués d'une icône et d'un texte pour les lecteurs d'écran (bonne réponse, mauvaise réponse), puis l'explication. Le tout est annoncé par une région `aria-live`.
- Une bonne réponse lance des confettis (`canvas-confetti`) aux trois couleurs du cours (`--ground`, `--ui`, `--light`), coupés en mouvement réduit. Un autre choix reste touchable ensuite, pour ne pas frustrer.
- Un schéma qui montre la réponse vient dans une scène `diagram` juste après : une question répondue remplit déjà un petit écran.
- Le test d'intégrité vérifie que chaque question a exactement une bonne réponse.

## La formule repliée

Le seul contenu replié d'une scène : `formula` sur une scène `title`, `poster`, `calculator` ou `quiz`, ou une pièce `{ "kind": "formula", "text": "…" }` dans une slide. Elle s'ouvre sous le titre fixe « La formule ».

- **Ce qu'elle contient** : la version en symboles d'un calcul que la scène vient de faire en mots (`Puissance = tension × courant. En symboles : P = U × I.`), avec au besoin une précision sur sa portée ou un exemple chiffré. Le test d'intégrité vérifie que chacune porte un `=`.
- **Le test** : on peut la laisser fermée sans rien rater de la suite. Seule une formule le passe à coup sûr, puisque le calcul est déjà fait en mots.
- **Tout le reste en sort** : une consigne de sécurité se voit toujours, dans le texte ou une scène à elle ; ce dont la suite a besoin (une idée fausse corrigée, une notion qui en prépare une autre) a son écran ; une information pratique (licence, mode d'emploi de l'appli) aussi. Ce qui ne sert à rien de tout ça est supprimé, pas replié.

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
   - formule repliée
   - mini-atelier (petit plateau avec un circuit simple à manipuler)
3. **Les blocs sur mesure** : composants propres à une notion (par exemple l'onde du courant alternatif). Sortie de secours pour ne pas tout faire rentrer dans des cases.

## Règles de conception

- Une scène = une idée = un écran (`100dvh`). Deux ou trois phrases au maximum, c'est l'image qui explique.
- Chaque notion s'ouvre sur sa page de titre : son numéro dans l'ordre des cours (sauf pour un cours à part), son titre et son résumé. Elle est fabriquée par `notions.ts` à partir de `title`, `summary` et `notions.json`, donc jamais écrite dans le JSON. Elle compte comme un écran (« 1 sur 10 »). Un lien vers une scène précise ne passe pas par elle.
- Vient ensuite une phrase (une scène titre), jamais directement un schéma, et la notion se termine par une phrase (scène `title`, `poster` ou `slide`). Vérifié par le test d'intégrité.
- Une question posée par une scène s'écrit en titre (`heading`), sa réponse en carte dessous. Rien n'est replié, sauf la formule (voir plus bas).
- Le scroll fait avancer la scène. Certaines scènes s'arrêtent pour une interaction, puis le scroll reprend.
- Chaque scène a un identifiant stable, pour permettre les liens directs vers un passage précis (depuis le lexique).
- La lecture reste linéaire : rien dans un cours ne mène ailleurs. Ni lien vers un autre cours dans les textes, ni lien de retour à l'accueil en fin de cours (la croix suffit) ; seule la ligne « Cours suivant » continue vers la notion qui suit.
- Les blocs sont paramétrables et thémables, pour varier le rendu d'une notion à l'autre tout en partageant le code.

## Glossaire

- Un fichier central de termes (`src/lib/content/glossary.json`) : identifiant, libellé, définition en une phrase, illustration de l'analogie, scène qui l'explique (notion + identifiant de scène).
- Dans les textes, `[[tension]]` devient un mot cliquable qui ouvre la fiche du terme (sa définition) dans un panneau du bas, qui se referme sur la même scène : aucun lien n'en sort.
- Le même fichier génère la page Lexique (`/reference/lexique`), liée depuis l'accueil : les termes par ordre alphabétique, chacun avec son ancre (`/reference/lexique#volt`) et une pastille par cours où il apparaît, à son nom et à ses couleurs : d'abord le cours qui l'explique (vers la scène qui l'explique), puis ceux qui le citent (vers la première scène qui le cite). On sait où l'on va avant de toucher.
- Le contenu des notions vit dans `src/lib/content/notions/`, un fichier JSON par notion, dans l'ordre de la grille donné par `notions.json`.

## Texte enrichi

Les textes des scènes (titres, formules, légendes de schéma) acceptent cinq balises, lues par `src/lib/richText.ts` :

| Écriture                         | Rendu                                                                                                               |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `[[tension]]`, `[[volt\|volts]]` | mot du glossaire, avec un libellé facultatif après la barre                                                         |
| `==multiplier et diviser==`      | mot surligné                                                                                                        |
| `**jamais**`, `*environ*`        | gras, italique (sans autre balise à l'intérieur)                                                                    |
| `{1,5 V}`                        | valeur avec unité, lue en toutes lettres (« 1,5 volt ») ; milliers séparés par une espace fine insécable (`\u202f`) |

Un retour à la ligne (`\n`) dans le texte d'une scène titre passe à la ligne à l'écran ; une espace insécable (`\u00a0`) garde un calcul d'un seul tenant. Les espaces de la ponctuation française, des milliers et des unités sont rendues insécables à l'affichage : les écrire normalement.

Un test d'intégrité (`src/lib/content/notions.test.ts`) vérifie que chaque terme et unité cité existe.

## Mouvement et capteurs

- Parallaxe au tilt via l'orientation du téléphone. Sur iOS, l'accès aux capteurs demande une autorisation : la demander dans le contexte (premier cours), pas à l'ouverture.
- Le réglage `prefers-reduced-motion` coupe la parallaxe et calme les animations.
- Voir les règles de performance dans `CLAUDE.md`.

## Mini-atelier et atelier complet

Le mini-atelier est un bloc comme les autres. L'atelier virtuel complet (hors MVP) en sera la version libre : même moteur de rendu et de simulation, plateau ouvert. Pour la simulation de circuit, s'appuyer sur un moteur existant plutôt que d'en écrire un.
