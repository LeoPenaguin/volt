# Ton et direction artistique

## Le ton

Les textes de l'appli sont en français.

- Texte sobre et direct.
- **Vouvoiement**, jamais de tutoiement.
- Peu d'adresse directe : on décrit les phénomènes (« le courant circule quand la boucle est fermée »). Le « vous » sert surtout aux consignes (« faites glisser le curseur »).
- Ne jamais supposer que le lecteur a peur ou qu'il est perdu.
- Proscrit : « bonne nouvelle », « pas de panique », « ne vous inquiétez pas », fausse complicité, ton infantilisant.
- Des faits plutôt que des promesses : « deux opérations suffisent » plutôt que « vous allez y arriver ».
- L'irrévérence passe par le visuel, pas par le texte.

### Exemple de référence (introduction)

> L'électricité est partout. On la voit rarement.
>
> Volt, ampère, watt, hertz. Quatre mots sur chaque étiquette, rarement expliqués.
>
> Deux opérations suffisent pour tout comprendre ici : multiplier et diviser.
>
> Les cours suivent un ordre conseillé, jamais imposé : chacun peut s'ouvrir en premier.

## Un domaine qui n'appartient à personne

L'électronique passe pour un milieu masculin, sans aucune raison. Volt ne doit rien en dégager : ni dans les mots, ni dans les images, ni dans les exemples. Le but n'est pas de viser un autre public, c'est de n'en exclure aucun.

### Les mots

- Pas de masculin générique pour désigner des personnes. Tournures épicènes : « les personnes qui réparent », « on », « quiconque », ou une formulation sans personne (« pour réparer un appareil »).
- Pas de point médian (« réparateur·ices ») : il gêne la lecture et les lecteurs d'écran. Le doublet reste possible quand rien d'autre ne marche (« celles et ceux »).
- Pas de vocabulaire de la bidouille virile ou de la culture geek : « bidouilleur », « maker », « geek », « mettre les mains dans le cambouis », « jouer avec des gros composants ».
- Pas de métaphores de force, de combat ou de conquête (« dompter le courant », « dominer l'électronique »).

### Les exemples

- Des objets du quotidien de tout le monde, pas seulement l'atelier ou le garage : sèche-cheveux, lampe, chargeur, machine à coudre, bouilloire, enceinte, synthétiseur, vélo électrique, perceuse.
- Quand un exemple met en scène quelqu'un, varier les prénoms et les situations, sans rôle attribué selon le genre.

### Les images

- Mains, silhouettes et photos traitées : des personnes variées, jamais une seule figure type.
- Éviter les codes visuels « tech virile » : noir et bleu néon façon gaming, fibre de carbone, métal brossé, pochoirs militaires, signalétique de chantier comme décor.
- Ne pas compenser par l'inverse : pas de rose « pour attirer les filles ». Les couleurs des sujets suffisent, sans code genré.

## Direction à l'essai : un aplat par cours

Depuis le 20 décembre 2026, d'abord sur la tension, puis sur tous les cours : chacun a sa couleur et aucun n'utilise plus la trame de points. Si l'essai est validé, le reste de ce document sera réécrit. Une notion sans `color` suit encore les règles ci-dessous.

- **Une couleur vive par cours, une seule**, en aplat du premier au dernier écran (`color` dans le JSON de la notion). Pas de changement de couleur d'une scène à l'autre, pas de trame de points.
- **Tout ce qui est posé dessus s'y adapte** : texte, barre de progression, boutons, cartes, schémas, fiches du glossaire. L'encre n'est ni noire ni blanche : c'est une nuance de la couleur du cours, foncée sur une couleur vive, claire sur une couleur profonde, la plus proche du fond qui reste lisible (calculée dans `src/lib/theme.ts`, au plus près du contraste AA de 4,5:1, jamais en dessous, vérifié par un test) ; le reste en découle (`[data-flat]` dans `layout.css`). La mise en évidence se fait en négatif : texte couleur du cours sur encre.
- **Deux tons à comparer** (`tone`) : `bright`, la couleur en fond et un texte foncé de la même teinte ; `deep`, l'inverse, un fond très sombre de cette teinte, un texte clair, et la couleur vive pour les grands titres, les boutons et les formes.
- **Des titres en montage** (scène `poster`) : chaque ligne, en capitales, remplit la largeur de l'écran, donc une ligne courte s'écrit en très grand ; entre elles, de petites bandes tapées à la machine.
- **Une police de titre compacte et brute**, Anton, très condensée et très grasse, façon affiche. Elle remplace Bricolage Grotesque dans les notions en couleur (`--display` dans `layout.css`) ; le texte courant ne change pas.
- **Aucun contour, aucune ombre** sur l'interface : des aplats pleins. Les cartes, les légendes et les réponses d'un questionnaire sont des bouts de papier coupés de travers (`scrap` dans `layout.css`), posés un peu penchés ; la réponse choisie se redresse et prend la couleur vive. Seules les actions et les valeurs (« 50 V ») sont en pastille arrondie, pleine, avec de l'air autour du texte.
- **Des photos découpées** aux ciseaux, posées sur une seule forme simple (cercle, étoile ou bande), sans petit élément décoratif autour, et qui surgissent à l'arrivée de la scène. Elles montrent un objet utile au propos.
- **Un rendu de vieux tirage pour toutes les photos**, même d'un objet récent : couleurs délavées, noirs adoucis, voile chaud, grain, marge crème. Le traitement est fait d'avance dans le fichier, jamais par un filtre à l'affichage.
- En mouvement réduit, tout est en place dès le départ.

### Un cours, une couleur

Chaque cours a sa couleur, et une seule : elle devient son repère, de l'accueil à la dernière scène. La seconde couleur est `accent` : le fond en `deep`, l'encre en `bright`. Sans `accent`, `src/lib/theme.ts` la calcule.

| Cours                         | `color`   | `tone`   | `accent`  |
| ----------------------------- | --------- | -------- | --------- |
| Introduction                  | `#4cc3ff` | `bright` | `#002a40` |
| Qu'est-ce que l'électricité ? | `#b48cff` | `deep`   | `#1d0b36` |
| Le circuit                    | `#b8f03c` | `bright` | `#1f3000` |
| La tension (volt)             | `#ff5a1f` | `deep`   | `#2d0c00` |
| Le courant (ampère)           | `#2bd9c8` | `deep`   | `#002a2e` |
| La résistance (ohm)           | `#ff3b5c` | `deep`   | `#2e0009` |
| La puissance (watt)           | `#ffa62b` | `bright` | `#3a1d00` |
| L'énergie (wattheure)         | `#4d9dff` | `deep`   | `#00184a` |
| Continu et alternatif (hertz) | `#f55cff` | `deep`   | `#2b0530` |
| Court-circuit et sécurité     | `#ffd21a` | `deep`   | `#231c00` |
| Lire une étiquette            | `#ff5c5c` | `bright` | `#3d0000` |
| Ouvrir un appareil            | `#45e35f` | `deep`   | `#032608` |
| Les étages de l'électronique  | `#a07bff` | `bright` | `#170540` |

Photos de l'essai (`src/lib/content/images/`), toutes en CC0 sur Wikimedia Commons :

- `pump` : <https://commons.wikimedia.org/wiki/File:Old_hand-cranked_water_pump_in_Govik.jpg>
- `voltmeter` : <https://commons.wikimedia.org/wiki/File:Vintage_voltmeter_(Unsplash).jpg>
- `batteries` : <https://commons.wikimedia.org/wiki/File:IKEA_LADDA_rechargeable_AA-batteries.jpg>
- `gamepad` : <https://commons.wikimedia.org/wiki/File:DualSense_Wireless_Controller_Cobalt_Blue.jpg>

## Le style visuel

Élégant, sobre et minimaliste, avec de temps en temps une touche d'originalité, voire d'extravagance. Sombre partout. L'appli s'efface derrière ce qu'elle explique ; ce qui la rend singulière, ce sont quelques éclats placés avec soin : la trame de points qui bouge, le jaune surligneur, une typographie expressive, un titre très grand.

### Deux couches

1. **L'interface : sobre et moderne**
   - Un design system de composants cohérents (boutons, cartes, champs, barres de progression, fiches du glossaire…).
   - Sombre et presque monochrome : encre claire sur papier sombre, cartes à peine plus claires que le fond, filets fins, coins arrondis, ombres diffuses à peine visibles.
   - Une seule couleur vive, le jaune `--highlight`, réservée à ce qui compte : l'action principale, un choix fait, un mot surligné. Les statuts (info, warning, error) ont leurs couleurs, toujours avec une icône ou un motif en plus.
   - Base technique : shadcn-svelte, restylé avec les jetons ci-dessous.
2. **Le décor des présentations : la trame de points et les schémas en collage**
   - Une grille de points qui respire, coule ou bascule selon ce que la scène explique (voir plus bas). C'est elle qui porte la couleur et le mouvement.
   - Feutrée : des variations sombres des couleurs de sujet, jamais un aplat criard.
   - Les schémas, eux, ont l'air faits à la main : papiers découpés, matières réelles, mouvement image par image (voir « Les schémas »).

En pratique : du texte et des composants calmes, posés sur un fond vivant mais discret, autour de schémas qui ont la main de quelqu'un.

### Composer une scène

Une scène `slide` (voir [docs/02-moteur-presentations.md](02-moteur-presentations.md)) combine librement des pièces. Varier les compositions d'une scène à l'autre évite la monotonie :

- **Sur le fond** : un titre et un paragraphe posés directement sur la trame. Le plus léger, à privilégier pour une idée simple.
- **En carte** : un encadré qui regroupe ce qui va ensemble (une liste de règles, une définition, un résultat).
- **Tailles** : une échelle courte, `s`, `m`, `l`, `xl`. Un titre `xl` seul à l'écran est une touche d'extravagance : à garder pour les moments forts.
- Une scène `title` posée sur une trame met encore son texte en carte, pour rester lisible.

### Mettre du texte en avant

| Mise en avant  | Écriture                 | Sens                                                  |
| -------------- | ------------------------ | ----------------------------------------------------- |
| Surligné jaune | `==mots==`               | l'essentiel de la scène, une ou deux fois au plus     |
| Gras           | `**mots**`               | insister dans un paragraphe (invisible dans un titre) |
| Italique       | `*mots*`                 | une nuance, un mot à prendre au sens propre           |
| Souligné jaune | `[[terme]]`              | un mot du glossaire, qui ouvre sa fiche               |
| Souligné clair | `[texte](notion#scene)`  | un lien vers une autre scène                          |
| Valeur         | `{12 V}`                 | une valeur et son unité, gardées d'un seul tenant     |
| Carte          | pièce `card` d'une slide | un groupe d'idées à lire ensemble                     |

Le jaune ne sert qu'au surlignage et à l'action principale : s'il est partout, il ne signale plus rien.

### Détails

- **Couleurs** : celles des sujets, toujours assombries, dans la trame ; dans l'interface, le jaune et les statuts seulement.
- **Formes** : coins arrondis (`1rem` pour les cartes, pilules pour les boutons et les choix), filets d'un pixel.
- **Typographies** : expressives pour les titres, très lisibles pour le texte ; pas de choix par défaut.
- **Images réelles** : toujours traitées (trame de points, bichromie, détourage), jamais une photo brute.
- **Schémas** : composés à la verticale pour le mobile, lecture de haut en bas. Exception possible pour les ondes (hertz) : temps qui défile vers le bas, ou passage en paysage.

## La trame de fond des présentations

Derrière certaines scènes, une grille de points couvre tout l'écran, comme une trame Ben-Day qui bouge. Elle accompagne ce que la scène explique sans le remplacer. Elle appartient à la couche décor : un fond sombre et moderne, des points à peine plus clairs, sous une interface sobre.

### Une couleur par sujet

Chaque sujet a sa couleur (dans `src/lib/content/course.json`), la même partout, pour que la couleur devienne un repère : « la tension, c'est l'orange ». L'ambiance est feutrée, jamais criarde : les points prennent la couleur du sujet mêlée à 72 % du papier sombre de la page, tout près du fond, le fond la même couleur mêlée à 90 % du papier. Un fond de scène est donc toujours une variation sombre de ses sujets, jamais un fond clair (vérifié par un test). Les couleurs du tableau sont des teintes de départ, pas ce qui s'affiche. Une scène qui parle de plusieurs sujets montre plusieurs couleurs, réparties d'un bord à l'autre de l'écran en dégradé (par exemple tension, puis courant, puis puissance dans `tension × courant = puissance`). Un cours prend par défaut la couleur de son sujet principal ; une scène qui parle d'autre chose passe à la couleur de ce sujet.

| Sujet (`subjects`)                                 | Couleur   |
| -------------------------------------------------- | --------- |
| Tension (`voltage`)                                | `#ff5a1f` |
| Courant (`current`)                                | `#2340ff` |
| Résistance (`resistance`)                          | `#7b2ff7` |
| Puissance (`power`)                                | `#ff3d9a` |
| Énergie (`energy`)                                 | `#3ddc84` |
| Fréquence, alternatif (`frequency`)                | `#00c2c7` |
| Danger, court-circuit (`danger`)                   | `#e4003a` |
| Neutre : introduction, étages, circuit (`neutral`) | `#8a867d` |

- Source de vérité : `src/lib/content/course.json`. Palette de départ, à ajuster.
- Pas de jaune comme couleur de sujet : le jaune `--highlight` sert au surlignage, et un mot surligné disparaîtrait dessus.
- La couleur n'est jamais le seul indice : le sujet est toujours nommé dans le texte.
- Le texte se pose sur la trame directement (pièces d'une slide) ou sur une carte (scènes `title`, pièce `card`). Les points restent assez sombres pour qu'une encre claire se lise par-dessus.
- Les schémas n'ont pas de trame derrière eux : leurs papiers sont posés sur le fond sombre de la page.

### Ce que les points veulent dire

Un effet, un sens, toujours le même. Un effet n'apparaît que si la scène parle du phénomène qu'il représente ; une scène sans phénomène à montrer garde seulement `breathe`, ou rien.

| Réglage   | Ce qu'on voit                                       | Sens                                                          |
| --------- | --------------------------------------------------- | ------------------------------------------------------------- |
| `flow`    | une vague qui avance dans une direction             | du courant circule                                            |
| `swing`   | la vague va et vient                                | le courant change de sens (alternatif)                        |
| `slope`   | gros points d'un côté, petits de l'autre            | une tension : la poussée part du côté des gros points (le +)  |
| `bulge`   | la grille se bombe comme un coussin                 | quelque chose s'accumule : énergie stockée, chaleur qui monte |
| `size`    | des points plus gros ou plus petits                 | une quantité : plus il y en a, plus les points sont gros      |
| `surge`   | tous les points s'emballent, puis se calment        | danger, emballement                                           |
| `breathe` | tous les points enflent et se rétractent, lentement | rien de particulier : le fond calme                           |

- **Intensité** : chaque effet reçoit un nombre, 1 pour l'ordinaire, 0,5 pour doux, 1,5 au plus (au-delà, l'effet joue comme à 1,5). Une valeur plus forte se voit, sans jamais devenir agressive : la vague du courant et le va-et-vient de l'alternatif vont un peu plus vite (sans monter plus haut), la pente est plus marquée, la respiration et le bombé plus amples. Exemple : un court-circuit fait courir la vague au plus vite, une résistance la freine à 0,4.
- **Retenue** : la trame se remarque avec plaisir, elle ne s'impose jamais. Les points ne grandissent jamais au point de se toucher, la taille d'une trame reste entre 0,6 et 1,2, les vagues sont lentes, l'onde et l'emballement restent discrets, et le passage d'un fond à l'autre se fait en un fondu court, d'environ une demi-seconde.
- **Direction** (`angle`, en degrés, 90 vers le bas) : celle des couleurs, de la vague et de la pente, qui partent du même côté.
- **Événements** : `burst` joue une fois à l'arrivée de la scène, `surge` (danger) ou `ripple` (une onde part du centre). Un toucher sur l'écran lance une onde depuis le doigt, comme un retour au geste, sans autre sens. `restart` fait repartir l'animation de zéro au lieu de la continuer.
- D'une scène à l'autre, couleurs, tailles, effets et intensités glissent en fondu ; une scène sans trame fait disparaître les points dans le papier.
- En mouvement réduit : une image fixe, les changements se font d'un coup, aucun événement.

## Les schémas

Direction choisie le 17 décembre 2026 : « fait main, collage ». Maquettes et règles complètes sur le canevas « Charte des schémas » (direction B) : <https://claude.ai/artifact/4sPKutCoZfTEVF4N9GANDH>.

Des papiers découpés posés sur la nuit, tenus par un bout de scotch. Le dessin a l'air fait à la main, image par image ; l'interface autour (barre de progression, légende) reste sobre.

### Ce qui ne change pas

- **Le test des deux secondes** : on comprend le dessin sans lire la légende. La silhouette se lit avant la texture.
- **Une idée par étape** : ce qui change s'allume, le reste se tait. Un seul éclat (halo jaune flou) par étape, sur ce qui change.
- **La couleur dit le sujet**, la même que la trame : ce qui circule (eau, courant) est bleu, ce qui pousse (hauteur, pile) est orange. Deux couleurs de sujet au plus par schéma.
- **Des étiquettes** dans le dessin, un ou deux mots : « pile », « ampoule », « hauteur ».
- Composé à la verticale, centré, juste au-dessus de sa légende.

### Le collage

- **Découpé, pas tracé** : les formes sont des morceaux de papier aux bords un peu irréguliers, avec une ombre courte. Pas de contours épais.
- **De vraies matières, par touches** : l'eau, le cuivre d'un fil, le verre d'une ampoule, le carton. Une ou deux par schéma.
- **Posé de travers** : chaque pièce tourne de 1 à 3°, un bout de scotch la tient, sans gêner la lecture.
- **Étiquettes tapées** à la machine (Special Elite) sur du papier crème, texte sombre.
- **Trame pour les ombres** : le côté ombré d'une pièce prend une trame de points.
- **Image par image** : le mouvement avance par à-coups, environ 12 images par seconde (`steps()`), façon stop motion. Le changement d'étape reste un fondu doux.
- Texte sur un papier vif : toujours sombre, contraste AA.

| Papier, matière | Teinte                | Usage                   |
| --------------- | --------------------- | ----------------------- |
| Carton          | `#8a7f72`             | contenants, tuyaux      |
| Kraft sombre    | `#2b2724`             | sol, fonds              |
| Papier crème    | `#efe6d2`             | étiquettes              |
| Eau             | texture bleue         | ce qui circule          |
| Cuivre          | `#f6cfa6` → `#8a4f2c` | fils électriques        |
| Papier orange   | `#e0612f`             | tension, pile           |
| Papier bleu     | `#5f78ff`             | courant                 |
| Papier jaune    | `#f2d21b`             | lumière, étape en cours |

### Dans l'appli

- **Aucun filtre SVG** (`<filter>`). Le bord découpé, le grain, l'ombre courte et le trait tremblé du circuit étaient des filtres : WebKit, le moteur de tous les navigateurs de l'iPhone, figeait l'écran à chaque changement d'étape (0,7 à 1,9 s sur un simulateur iOS 26.4), même avec un calque par étape. Ils sont retirés le 20 décembre 2026. Ces textures reviendront, si elles reviennent, dans le tracé lui-même ou dans une image préparée d'avance ; un halo se fait en dégradé, une trame en motif (`<pattern>`).
- **Un schéma est une pile de calques**, un SVG chacun, superposés. Ce qui change d'une étape à l'autre est dessiné d'avance, dans un calque par étape (fil écarté puis rejoint, ampoule éteinte puis allumée), et le changement d'étape ne fait que modifier l'**opacité** de ces calques.
- Ce qui bouge en continu (le courant, les gouttes) a son propre calque.
- Premier schéma refait ainsi : le circuit (`Circuit.svelte`). Mesuré dans Chrome sur deux changements d'étape, quand il avait encore ses filtres : 11 ms de rastérisation, contre 98 ms pour le même dessin en un seul SVG. À confirmer sur un vrai Android milieu de gamme.
- Les étiquettes utilisent Special Elite (`font-typewriter`), embarquée comme les autres polices ; les papiers ont leurs jetons (`fill-cardboard`, `fill-paper-orange`…) dans `src/routes/layout.css`.
- Le mouvement reste en `transform` et `opacity`. En mouvement réduit : l'image finale de chaque étape, fixe.

## Les vibrations

Comme la trame, une vibration a un sens, toujours le même, et reste rare pour garder sa valeur. Seulement dans les apps (`@capacitor/haptics`, `src/lib/haptics.ts`) : sur le web, l'iPhone ne vibre pas et Android ne distingue pas assez les vibrations. Le réglage « vibrations » du téléphone s'applique.

| Vibration (`feel`) | Ressenti              | Quand                                                                                                        |
| ------------------ | --------------------- | ------------------------------------------------------------------------------------------------------------ |
| `tick`             | petit cran            | une nouvelle scène, une étape de schéma sans autre sens, une étape en remontant, un choix dans la calculette |
| `touch`            | toucher léger         | la fiche d'un mot du glossaire s'ouvre, une note se plie ou se déplie, une onde part sous le doigt           |
| `appear`           | choc moyen            | quelque chose apparaît dans un schéma : l'ampoule s'allume, l'eau arrive, un étage s'ajoute                  |
| `disappear`        | choc léger            | quelque chose s'en va : l'ampoule s'éteint, l'eau passe moins, le fusible coupe tout                         |
| `boundary`         | choc fort             | passage d'une notion à la suivante dans le défilement                                                        |
| `done`             | vibration de réussite | une notion lue jusqu'au bout (barre pleine), une fois                                                        |
| `danger`           | vibration d'alerte    | l'emballement de la trame (`surge`), le court-circuit dans son schéma                                        |

- Chaque schéma dit ce que montre chacune de ses étapes (`STEP_FEELS` dans `src/lib/blocks/diagrams/index.ts`) ; un nouveau schéma s'y ajoute.
- Jamais de vibration continue calée sur une animation : pénible, et elle vide la batterie.
- Le mouvement réduit ne coupe pas les vibrations : il calme ce qui se voit, pas ce qui se sent.
- Pas encore : un interrupteur dans l'appli pour les couper, quand elle aura des réglages.

## Jetons de l'interface

Source de vérité des jetons de la couche interface. L'appli est sombre partout, par défaut et sans mode clair : le papier est le fond sombre, l'encre le texte et les traits clairs posés dessus. Ils sont définis dans `src/routes/layout.css` ; toute modification se fait aux deux endroits.

| Jeton            | Valeur                  | Usage                                                                                   |
| ---------------- | ----------------------- | --------------------------------------------------------------------------------------- |
| `--ink`          | `#f2efe8`               | Encre : texte et traits ; blanc cassé légèrement chaud                                  |
| `--paper`        | `#121110`               | Papier : fond, presque noir légèrement chaud                                            |
| `--surface`      | `#1c1b19`               | Cartes, fiches, champs : un cran plus clair que le papier                               |
| `--line`         | encre à 16 % sur papier | Filets autour des cartes, des choix et des champs                                       |
| `--highlight`    | `#ffe600`               | Jaune surligneur : mise en évidence, texte couleur papier dessus, jamais de texte jaune |
| `--info`         | `#7aa2ff`               | Statut info                                                                             |
| `--warning`      | `#f0a73c`               | Statut avertissement                                                                    |
| `--error`        | `#ff6b6b`               | Statut erreur                                                                           |
| `--border-width` | `1px`                   | Épaisseur des filets                                                                    |
| `--radius`       | `1rem`                  | Coins des cartes                                                                        |

- Les couleurs de statut passent le contraste AA en texte sur le papier. Elles s'utilisent en bordure, icône ou texte, toujours avec une icône.
- Classes Tailwind : `frame` (filet arrondi d'une carte), `shadow-soft` (ombre diffuse), `bg-card` (surface), `bg-highlight` (toujours avec `text-accent-foreground`, le texte sombre), `text-info`, `border-warning`, `text-error`. Un mot surligné s'écrit `<mark>`.
- Boutons et choix : en pilule (`rounded-full`) ou arrondis (`rounded-xl`), avec un filet. L'action principale est jaune ; les autres ont un filet qui s'éclaircit au survol. Un choix coché prend un filet jaune et un fond jaune très léger. À l'appui, l'élément rétrécit à peine (`active:scale-[0.98]`).
- Focus clavier : contour d'encre de 2 px, décalé de 2 px.
- Les variables de shadcn-svelte (`--background`, `--card`, `--border`…) pointent vers ces jetons : un composant ajouté par sa CLI en hérite.
- Pas de mode clair. Les barres système des apps sont réglées en conséquence (`DARK` dans `capacitor.config.ts`), comme la couleur du navigateur (`theme-color`).

### Typographies

- **Titres et textes de scène** : Bricolage Grotesque (classe `font-display`), grotesque expressive au caractère un peu bancale : la touche d'originalité de la typographie.
- **Texte courant** : Atkinson Hyperlegible Next (police par défaut), dessinée pour la lisibilité, y compris pour les personnes malvoyantes.
- Les deux sont embarquées (`@fontsource-variable`), pour fonctionner hors ligne dans l'appli.

## Le mouvement

- Dans les présentations, des éléments arrivent et repartent en continu : rythme dynamique, presque hypnotique. Le plaisir de suivre fait partie de l'objectif.
- Parallaxe légère quand on incline le téléphone : le décor bouge un peu moins vite que le texte.

## Accessibilité

- `prefers-reduced-motion` : parallaxe coupée, mouvements calmés.
- Texte toujours lisible : contraste AA au moins, y compris posé sur la trame.

## Références à rassembler

Moodboard à constituer dans l'esprit « sobre, avec un éclat » : des interfaces sombres et calmes, et des exemples de la touche inattendue qui les rend singulières. Il servira de référence commune pour tous les blocs. Les premières références (affiches punk, pop art, fanzines) correspondaient à l'ancienne direction néo-brutaliste.
