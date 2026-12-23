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

## Le design des cours

Choisi le 20 décembre 2026, il remplace le premier essai en aplats (Anton, papiers découpés) et les schémas en collage. Maquette animée : <https://claude.ai/artifact/Gx9pCyy6THhEdZEfxHFJuE>. Il vaut pour toutes les notions qui ont une `color`, donc tous les cours ; l'accueil en reprend les cartes et les polices, le lexique les polices seulement, tous deux sur le fond sombre de l'appli.

### Trois couleurs par cours

Chaque cours a trois couleurs, et seulement celles-là, sur tous ses écrans :

- **Fond** : un aplat sur tout l'écran, sans dégradé, texture ni trame de points.
- **Interface** : tout ce qui est posé dessus (en-tête, titres, traits des schémas, cartes).
- **Clair** : une teinte très pâle de la couleur vive, pour les perles du courant, l'eau, la lumière et les valeurs en pastille. Jamais un grand aplat.

| Cours                         | Fond      | Interface | Clair     |
| ----------------------------- | --------- | --------- | --------- |
| Pourquoi Volt ?               | `#f4ead5` | `#2a1c0a` | `#fffaf0` |
| Introduction                  | `#4cc3ff` | `#002a40` | `#dbf3ff` |
| Qu'est-ce que l'électricité ? | `#1d0b36` | `#b48cff` | `#f0e8ff` |
| Le circuit                    | `#b8f03c` | `#1f3000` | `#fffbd1` |
| La tension (volt)             | `#2d0c00` | `#ff5a1f` | `#ffd9c4` |
| Le courant (ampère)           | `#002a2e` | `#2bd9c8` | `#d4fff9` |
| La résistance (ohm)           | `#2e0009` | `#ff3b5c` | `#ffd6dd` |
| La puissance (watt)           | `#ffa62b` | `#3a1d00` | `#fff3dc` |
| L'énergie (wattheure)         | `#00184a` | `#4d9dff` | `#dbe9ff` |
| Continu et alternatif (hertz) | `#2b0530` | `#f55cff` | `#fddeff` |
| Court-circuit et sécurité     | `#231c00` | `#ffd21a` | `#fff6d1` |
| Lire une étiquette            | `#ff5c5c` | `#3d0000` | `#ffdede` |
| Ouvrir un appareil            | `#032608` | `#45e35f` | `#daf9df` |
| Les étages de l'électronique  | `#a07bff` | `#170540` | `#ece5ff` |

- Dans le JSON : `color` est la couleur vive. Avec `tone: "bright"` elle sert de fond, avec `tone: "deep"` d'interface ; `accent` est l'autre couleur de la paire. `light`, facultatif, fixe la teinte claire ; sans lui, c'est la couleur vive mêlée de 80 % de blanc (`src/lib/theme.ts`).
- Un test vérifie que le texte passe le contraste AA (4,5:1) sur son fond dans chaque cours.
- La mise en évidence se fait en négatif : texte couleur du fond sur couleur d'interface.

### L'écran

Référence : 390 × 844. Marges de 28 px en haut, 24 px sur les côtés, 32 px en bas, 20 px entre les blocs ; resserrées sur un écran de moins de 700 px de haut (`--screen-top` et `--screen-bottom` dans `layout.css`).

1. **La barre ondulée** (`src/lib/engine/WaveProgress.svelte`) : un fil qui ondule en sinusoïde régulière (des ondes toutes pareilles), plein jusqu'à la scène en cours, où une perle est posée. La perle glisse le long du fil en 0,4 s.
2. **Le nom du cours et la position** : « La tension · 3 sur 9 », sans l'unité entre parenthèses. Dessous la barre ondulée, qui a à sa droite la croix « Fermer le cours » : un rond en couleur d'interface, la croix couleur du fond. Ni bouton Retour ni bouton Suivant : on avance en faisant défiler.
3. **La scène**, centrée dans la place qui reste.
4. **La carte de texte** : un galet en couleur d'interface, aux rayons inégaux (classe `frame`, voir `[data-flat] .frame`), texte couleur du fond. À l'intérieur, fond et interface échangent leurs rôles, donc tout ce qu'on y pose s'adapte seul. Sous un schéma, les légendes sont une pile de cartes : celles qui restent dépassent dessous, deux au plus, de 8 px chacune, plus pâles et sans texte, et plus aucune sur la dernière étape ; un petit compte en haut à droite (« 2/3 ») dit où l'on en est ; la carte lue part sur la gauche en 0,5 s. Avec `prefers-reduced-motion`, le changement est immédiat.

**La marque** (`src/lib/components/Brand.svelte`) : le logo de l'appli : la forme signature seule, couleur du texte, sans éclair (sa marche en tient lieu), à gauche de « Volt ». En 32 px en haut de l'accueil, en 20 px au-dessus d'un cours.

**La feuille** (`src/lib/components/Sheet.svelte`) : le cours monte par-dessus l'accueil et s'arrête sous la marque. Elle a des coins de 34 px en haut et aucun en bas, et son fond est celui du cours ; en haut, l'en-tête ci-dessus. Derrière, l'accueil est caché par un aplat de la couleur du fond qui apparaît en fondu, avec la marque en petit. La feuille monte en 0,4 s (ease-in-out), dans le même temps que ce fond. Avec `prefers-reduced-motion`, un simple fondu. Aucun flou ni ombre.

**La page de titre** (`src/lib/blocks/Opening.svelte`) ouvre chaque cours : son numéro sur la forme signature en couleur d'interface, qui monte à l'ouverture du cours, son titre en 44 px, son résumé à même le fond. La même pour tous, sans schéma : rien n'est encore expliqué.

**L'accueil** : une grille de deux colonnes à toutes les tailles d'écran, sauf la carte du cours à part, tout en haut, qui prend les deux : la forme signature à gauche, le texte à droite. Chaque carte est un galet (classe `pebble`) aux couleurs de son cours, fond et interface dans le même sens que ses écrans ; autour, le fond sombre de l'appli et son encre claire. Les titres de page font 44 px, comme celui d'un cours, alignés sur le texte des cartes.

**Le lexique** : une liste dense et sobre, sans carte ni couleur de cours. Un mot, sa définition en petit, une flèche vers la scène qui l'explique, et un filet fin entre les mots.

Choix de questionnaire, boutons et champs : des pilules d'au moins 44 px de haut, pleines quand elles sont choisies, en simple contour de 3 px sinon. L'affiche (`poster`) écrit son titre en 40 px, ses bandes en pilules et son texte sur un galet. Ses photos, traitées d'avance dans le fichier, sont posées sur une seule forme ronde.

### Polices des cours

- **Space Grotesk** (`font-display`) : en-tête, titres (28 à 40 px, moins si la scène est pleine), légendes dans les schémas, chiffres.
- **Inter** : texte courant et cartes (19 px, graisse 600 sur une carte).

Photos des affiches (`src/lib/content/images/`), toutes en CC0 sur Wikimedia Commons :

- `pump` : <https://commons.wikimedia.org/wiki/File:Old_hand-cranked_water_pump_in_Govik.jpg>
- `voltmeter` : <https://commons.wikimedia.org/wiki/File:Vintage_voltmeter_(Unsplash).jpg>
- `batteries` : <https://commons.wikimedia.org/wiki/File:IKEA_LADDA_rechargeable_AA-batteries.jpg>
- `gamepad` : <https://commons.wikimedia.org/wiki/File:DualSense_Wireless_Controller_Cobalt_Blue.jpg>
- `switch` : <https://commons.wikimedia.org/wiki/File:Plastic_Light_switch.jpg> (symbole de cloche effacé)
- `hairdryer` : <https://commons.wikimedia.org/wiki/File:Elektrische_haardroger_van_het_merk_Elektro_Praga_-_INDUS_V09509.JPG>
- `charger` : <https://commons.wikimedia.org/wiki/File:Orico_YC-PE0508000H_multiport_USB_charger-1.jpg> (marque et référence effacées)
- `drill` : <https://commons.wikimedia.org/wiki/File:Cordless_drill_Metabo_BS_14,4_Li.JPG>

Une photo par cours suffit, sur sa première affiche, et seulement pour montrer un objet précis. Chacune est détourée, passée (couleurs adoucies, grain) et bordée de papier crème déchiré, dans un fichier WebP de 800 px au plus.

## La forme signature

Le décalage : deux moitiés arrondies posées côte à côte, la droite plus haute que la gauche. C'est l'image de la tension, une différence de hauteur entre deux points. Jamais retournée ni inclinée : la moitié droite est toujours la plus haute.

- Le tracé est dans `src/lib/voltShape.ts` (`VOLT_SHAPE`, dans une zone de 100 × 100), dessiné par un seul composant, `src/lib/components/VoltShape.svelte` : taille, couleur, et au centre (50, 50) un contenu facultatif.
- Chiffres et « ? » : Space Grotesk 700, taille 41 dans la zone de 100, ligne de base à y = 64,4. « 10 » à « 13 » tiennent dans la forme (vérifié par un test).
- Où elle sert : le logo (seule, couleur du texte), le numéro de cours sur la page de titre et sur les tuiles de l'accueil, le « ? » de « Pourquoi Volt ? », les encadrés de don (le cœur crème dans la forme rouge, 46 px). Décorative partout (`aria-hidden`) : le texte à côté dit le cours et sa place.
- Sur la page de titre, la première fois qu'elle passe à l'écran, elle part d'un carré arrondi (les deux moitiés à égalité, `offsetPath(0)`) et la droite monte pendant que la gauche descend, jusqu'à la forme finale (`offsetPath(26)`) : une seule fois, en 0,5 s, ease-in-out ; le chiffre ne bouge pas. L'attribut `d` change à chaque image (`requestAnimationFrame`), car Safari n'anime pas `d` en CSS : une exception à « `transform` et `opacity` seulement », pour un seul petit tracé. Sous `prefers-reduced-motion`, la forme finale d'emblée.
- La fleur à huit lobes ne reste que derrière les photos des affiches (forme `burst`, `src/lib/blocks/burst.ts`), avec `circle` et `slab`.

## L'icône

La forme signature seule, crème `#f3ece0` sur un fond presque noir `#111010`, sans éclair. Une seule forme, lisible jusqu'à 16 px. Elle occupe 60 % de l'icône, et un peu moins (51 %) sur la couche avant d'Android, pour rester dans la zone que le téléphone ne découpe pas.

- Les sources sont dans `assets/`, en SVG : `icon-only.svg` (iOS et icône Android classique), `icon-foreground.svg` et `icon-background.svg` (les deux couches de l'icône adaptative d'Android, que le téléphone découpe en cercle ou en carré arrondi : le dessin reste au milieu). Après `pnpm mobile:icons`, garder seulement les images : l'outil réécrit aussi `AndroidManifest.xml` (il en retire le `meta-data` du FileProvider) et `Contents.json`.
- `pnpm mobile:icons` en tire toutes les tailles avec `@capacitor/assets`, plus `static/apple-touch-icon.png` (un site ajouté à l'écran d'accueil d'un iPhone). Commande pour macOS (`sips`).
- Le favicon (l'onglet du serveur de dev), `src/lib/assets/favicon.svg`, est le même dessin aux coins arrondis, à reprendre à la main s'il change.

## Le style visuel

Cette partie décrit une notion sans `color` ; aucune n'en est là aujourd'hui. Les cours suivent [leur propre design](#le-design-des-cours).

Élégant, sobre et minimaliste, avec de temps en temps une touche d'originalité, voire d'extravagance. Sombre partout. L'appli s'efface derrière ce qu'elle explique ; ce qui la rend singulière, ce sont quelques éclats placés avec soin : la trame de points qui bouge, le jaune surligneur, une typographie expressive, un titre très grand.

### Deux couches

1. **L'interface : sobre et moderne**
   - Un design system de composants cohérents (boutons, cartes, champs, barres de progression, fiches du glossaire…).
   - Sombre et presque monochrome : encre claire sur papier sombre, cartes à peine plus claires que le fond, filets fins, coins arrondis, ombres diffuses à peine visibles.
   - Une seule couleur vive, le jaune `--highlight`, réservée à ce qui compte : l'action principale, un choix fait, un mot surligné. Les statuts (info, warning, error) ont leurs couleurs, toujours avec une icône ou un motif en plus.
   - Base technique : shadcn-svelte, restylé avec les jetons ci-dessous.
2. **Le décor des présentations : la trame de points**
   - Une grille de points qui respire, coule ou bascule selon ce que la scène explique (voir plus bas). C'est elle qui porte la couleur et le mouvement.
   - Feutrée : des variations sombres des couleurs de sujet, jamais un aplat criard.

En pratique : du texte et des composants calmes, posés sur un fond vivant mais discret.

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

Aucun cours ne l'utilise aujourd'hui : elle ne se voit que derrière une notion sans `color`.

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

Des formes rondes et épaisses, en trois couleurs, dans une zone de 400 × 440. Le collage (papier découpé, scotch, étiquettes tapées) est abandonné depuis le 20 décembre 2026.

- **Le test des deux secondes** : on comprend le dessin sans lire la carte. Une idée par étape.
- **Traits** : 18 pour le trait principal, 5 à 8 pour les détails, bouts et jonctions ronds. Plots de 26. Boucles aux coins d'au moins 60 de rayon ; aucun angle vif.
- **Pièces communes** (`src/lib/blocks/diagrams/parts/`) : la pile (`Battery`), la lampe (`Bulb`), la boucle (`loop.ts`), les perles du courant (`Pearls`), le tuyau à gouttes (`Tube`). Toujours les mêmes d'un schéma à l'autre.
- **Couleurs** : `foreground` (interface), `background` (fond), `light` (ce qui coule ou brille) et `dark`, la plus sombre de la paire, pour ce qui se dessine sur le clair.
- **Sens du courant** : il sort du + de la pile, à droite, monte, traverse la lampe et redescend à gauche.
- **Légendes** : Space Grotesk, 18 à 22 px, près de ce qu'elles nomment, reliées par un pointillé rond si besoin.

### Mouvement et performance

- **Aucun filtre** (`<filter>`, `filter`) : WebKit, le moteur de tous les navigateurs de l'iPhone, figeait l'écran de 0,7 à 1,9 s à chaque changement d'étape. Ce qui s'allume ou chauffe est un dégradé radial dont l'opacité change.
- `transform` et `opacity` seulement, avec deux exceptions : la montée de la forme signature (voir plus haut) et les perles, un seul tracé pointillé dont le décalage avance (`stroke-dashoffset`), bien plus léger qu'un élément par perle. Si un Android milieu de gamme perd des images, leur donner un calque à part.
- Boucles en pause hors écran ; en mouvement réduit, l'image finale de chaque étape, fixe.

## Les vibrations

Comme la trame, une vibration a un sens, toujours le même, et reste rare pour garder sa valeur. Seulement dans les apps (`@capacitor/haptics`, `src/lib/haptics.ts`) : dans le navigateur du serveur de dev, l'iPhone ne vibre pas et Android ne distingue pas assez les vibrations. Le réglage « vibrations » du téléphone s'applique.

| Vibration (`feel`) | Ressenti              | Quand                                                                                                        |
| ------------------ | --------------------- | ------------------------------------------------------------------------------------------------------------ |
| `tick`             | petit cran            | une nouvelle scène, une étape de schéma sans autre sens, une étape en remontant, un choix dans la calculette |
| `touch`            | toucher léger         | la fiche d'un mot du glossaire s'ouvre, une formule se plie ou se déplie, une onde part sous le doigt        |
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

Les appels aux dons ont trois couleurs à eux, qu'aucun cours ne porte : `--donation-paper` (`#f5ead9`, crème), `--donation-ink` (`#2a1a0b`, brun) et `--donation-red` (`#c8102e`, rouge). Classes `bg-donation-paper`, `text-donation-ink`, `bg-donation-red`…

- Les couleurs de statut passent le contraste AA en texte sur le papier. Elles s'utilisent en bordure, icône ou texte, toujours avec une icône.
- Classes Tailwind : `frame` (filet arrondi d'une carte), `shadow-soft` (ombre diffuse), `bg-card` (surface), `bg-highlight` (toujours avec `text-accent-foreground`, le texte sombre), `text-info`, `border-warning`, `text-error`. Un mot surligné s'écrit `<mark>`.
- Boutons et choix : en pilule (`rounded-full`) ou arrondis (`rounded-xl`), avec un filet. L'action principale est jaune ; les autres ont un filet qui s'éclaircit au survol. Un choix coché prend un filet jaune et un fond jaune très léger. À l'appui, l'élément rétrécit à peine (`active:scale-[0.98]`).
- Focus clavier : contour d'encre de 2 px, décalé de 2 px.
- Les variables de shadcn-svelte (`--background`, `--card`, `--border`…) pointent vers ces jetons : un composant ajouté par sa CLI en hérite.
- Pas de mode clair. Les barres système des apps sont réglées en conséquence (`DARK` dans `capacitor.config.ts`), comme la couleur du navigateur (`theme-color`).

### Typographies

- **Titres et textes de scène** : Space Grotesk (classe `font-display`).
- **Texte courant** : Inter (police par défaut).
- Les deux sont embarquées (`@fontsource-variable`), pour fonctionner hors ligne dans l'appli.

## Les appels aux dons

Une identité à eux, sobre : des faits, sans culpabiliser ni insister. Composants dans `src/lib/components/Donation*.svelte`, logique dans `src/lib/donation.ts`.

- Le rouge `#c8102e` ne sert qu'aux dons, nulle part ailleurs dans l'appli : le cœur et les boutons. Rouge sur crème et crème sur rouge : 4,95:1.
- Le cœur est plein (`DonationIcon`), décoratif. Sur le bandeau et la carte, il est posé en crème au centre de la forme signature, rouge, en 46 px.
- La pilule « Faire un don » (Space Grotesk 700, 44 px de haut au moins) : crème, texte brun et cœur rouge sur l'accueil ; rouge, texte et cœur crème sur le bandeau et la carte. Nom accessible : « Faire un don (ouvre Ko-fi dans le navigateur) ».
- Le bandeau de l'accueil, crème, en galet comme les tuiles, sur toute la largeur de la grille après la deuxième rangée, un quart de l'écran au plus : « Volt est gratuit et sans publicité. Il tient grâce aux dons de celles et ceux qui l'utilisent. » Une croix « Masquer l'appel aux dons » le cache 30 jours.
- La carte entre deux cours, crème, en galet : « Volt est gratuit et sans publicité. Il vit des dons. »
- Ni filtre ni ombre floue, comme partout.

## Le mouvement

- Dans les présentations, des éléments arrivent et repartent en continu : rythme dynamique, presque hypnotique. Le plaisir de suivre fait partie de l'objectif.
- Parallaxe légère quand on incline le téléphone : le décor bouge un peu moins vite que le texte.

## Accessibilité

- `prefers-reduced-motion` : parallaxe coupée, mouvements calmés.
- Texte toujours lisible : contraste AA au moins, y compris posé sur la trame.

## Références à rassembler

Moodboard à constituer dans l'esprit « sobre, avec un éclat » : des interfaces sombres et calmes, et des exemples de la touche inattendue qui les rend singulières. Il servira de référence commune pour tous les blocs. Les premières références (affiches punk, pop art, fanzines) correspondaient à l'ancienne direction néo-brutaliste.
