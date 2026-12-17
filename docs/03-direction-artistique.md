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
> Les notions sont indépendantes. Commencez par celle qui vous intrigue.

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
- Ne pas compenser par l'inverse : pas de rose « pour attirer les filles ». Les couleurs criardes du décor suffisent, sans code genré.
- Le punk et le néo-brutalisme restent : c'est leur côté collage, fait main et joyeux qu'on garde, pas leur côté agressif.

## Le style visuel

Collage, néo-brutalisme, presque pop art. Un style très contraint, rapide à produire et à décliner en blocs réutilisables, où un schéma un peu brut paraît voulu.

### Deux couches qui se mélangent

Le style naît du mélange de deux couches. C'est leur contraste qui le rend percutant.

1. **L'interface : néo-brutalisme**
   - Un design system de composants cohérents (boutons, cartes, champs, onglets, barres de progression, fiches du glossaire…), dans l'esprit de l'application Pixel Nul.
   - Sombre et presque monochrome : encre claire sur papier sombre, bordures épaisses, ombres franches décalées, typographie nette.
   - La couleur est réservée au sens : mettre un élément en évidence, ou signaler un statut (info, warning, error).
   - Les statuts ne reposent pas sur la seule couleur (le décor est déjà très coloré) : icône, motif ou bordure propre à chaque statut.
   - Base technique : shadcn-svelte, restylé en néo-brutaliste. Les ports communautaires « neobrutalism-svelte » et la librairie React neobrutalism.dev servent de références visuelles, pas de dépendances.
   - Les schémas électriques suivent aussi cette couche : traits d'encre épais, formes nettes, style néo-brutaliste. Traitement exact à définir.
2. **Le décor et le contenu des présentations : pop art et punk**
   - Aplats de couleurs criardes, collages qui ont l'air faits à la main, formes découpées, photos traitées.
   - C'est cette couche qui porte l'énergie et le mouvement.

En pratique : les composants et les schémas restent sobres et lisibles, posés sur un collage coloré et vivant.

### Détails

- **Couleurs** : nombreuses et criardes dans la couche décor. L'accueil reste plus calme mais en porte déjà des signes ; les présentations sont pleinement pop. Dans la couche interface, la couleur ne sert qu'à mettre en évidence ou à signaler un statut.
- **Formes et traits** : bordures épaisses, formes découpées, collages, aplats de couleurs franches.
- **Typographies** : fontes expressives et singulières, pas de choix par défaut.
- **Images réelles** : toujours traitées (trame de points façon pop art, bichromie, détourage), jamais une photo brute.
- **Schémas** : composés à la verticale pour le mobile, lecture de haut en bas. Exception possible pour les ondes (hertz) : temps qui défile vers le bas, ou passage en paysage.
- **Hiérarchie de l'accueil** : les notions d'abord ; chaque section basse peut avoir son propre traitement (couleur, texture de collage).

## La trame de fond des présentations

Derrière certaines scènes, une grille de points couvre tout l'écran, comme une trame Ben-Day qui bouge. Elle accompagne ce que la scène explique sans le remplacer. Elle appartient à la couche décor : un fond plutôt sombre et moderne, des points plus clairs, en contraste avec l'interface brutaliste posée dessus.

### Une couleur par sujet

Chaque sujet a sa couleur, la même partout, pour que la couleur devienne un repère : « la tension, c'est l'orange ». L'ambiance est feutrée, jamais criarde : les points prennent la couleur du sujet mêlée à 72 % du papier sombre de la page, tout près du fond, le fond la même couleur mêlée à 90 % du papier. Un fond de scène est donc toujours une variation sombre de ses sujets, jamais un fond clair (vérifié par un test). Les couleurs du tableau sont des teintes de départ, pas ce qui s'affiche. Une scène qui parle de plusieurs sujets montre plusieurs couleurs, réparties d'un bord à l'autre de l'écran en dégradé (par exemple tension, puis courant, puis puissance dans `tension × courant = puissance`). Un cours prend par défaut la couleur de son sujet principal ; une scène qui parle d'autre chose passe à la couleur de ce sujet.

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

- Source de vérité : `src/lib/subjects.ts`. Palette de départ, à ajuster.
- Pas de jaune comme couleur de sujet : le jaune `--highlight` sert au surlignage, et un mot surligné disparaîtrait dessus.
- La couleur n'est jamais le seul indice : le sujet est toujours nommé dans le texte.
- Le texte d'une scène à trame est posé sur un cadre papier (`frame`, ombre dure), donc toujours encre claire sur papier sombre. Choix provisoire : un texte posé directement sur la couleur reste à décider.
- Les schémas n'ont pas de trame : leurs traits d'encre sont dessinés sur le papier sombre de la page. Leurs aplats (l'eau…) restent assez sombres pour ne pas éclairer l'écran.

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

| Jeton             | Valeur    | Usage                                                                                   |
| ----------------- | --------- | --------------------------------------------------------------------------------------- |
| `--ink`           | `#f2efe8` | Encre : texte, traits, bordures, ombres ; blanc cassé légèrement chaud                  |
| `--paper`         | `#121110` | Papier : fond, presque noir légèrement chaud                                            |
| `--highlight`     | `#ffe600` | Jaune surligneur : mise en évidence, texte couleur papier dessus, jamais de texte jaune |
| `--info`          | `#7aa2ff` | Statut info                                                                             |
| `--warning`       | `#f0a73c` | Statut avertissement                                                                    |
| `--error`         | `#ff6b6b` | Statut erreur                                                                           |
| `--border-width`  | `3px`     | Épaisseur des cadres                                                                    |
| `--shadow-offset` | `4px`     | Décalage de l'ombre dure                                                                |
| `--radius`        | `0`       | Coins droits partout                                                                    |

- Les couleurs de statut passent le contraste AA en texte sur le papier. Elles s'utilisent en bordure, icône ou texte, toujours avec une icône.
- Classes Tailwind : `frame` (cadre d'encre), `shadow-hard` (ombre dure), `bg-highlight` (toujours avec `text-accent-foreground`, le texte sombre), `text-info`, `border-warning`, `text-error`. Un mot surligné s'écrit `<mark>`.
- Élément cliquable : cadre et ombre dure ; au survol il passe au jaune, à l'appui il s'enfonce (l'ombre disparaît, l'élément glisse de 4 px).
- Focus clavier : contour d'encre de 3 px, décalé de 2 px.
- Les variables de shadcn-svelte (`--background`, `--primary`, `--border`…) pointent vers ces jetons. Un composant ajouté par sa CLI hérite donc des couleurs et des coins droits ; ses bordures fines et ses ombres douces sont à remplacer par `frame` et `shadow-hard` en l'ajoutant.
- Pas de mode clair. Les barres système des apps sont réglées en conséquence (`DARK` dans `capacitor.config.ts`), comme la couleur du navigateur (`theme-color`).

### Typographies

- **Titres et textes de scène** : Bricolage Grotesque (classe `font-display`), grotesque expressive et un peu bancale, esprit fanzine.
- **Texte courant** : Atkinson Hyperlegible Next (police par défaut), dessinée pour la lisibilité, y compris pour les personnes malvoyantes.
- Les deux sont embarquées (`@fontsource-variable`), pour fonctionner hors ligne dans l'appli.

## Le mouvement

- Dans les présentations, des éléments arrivent et repartent en continu : rythme dynamique, presque hypnotique. Le plaisir de suivre fait partie de l'objectif.
- Parallaxe légère quand on incline le téléphone : les couches du collage bougent à des vitesses différentes.

## Accessibilité

- `prefers-reduced-motion` : parallaxe coupée, mouvements calmés.
- Texte toujours lisible, contraste suffisant malgré les couleurs vives.

## Références à rassembler

Moodboard à constituer : affiches punk, Roy Lichtenstein, Barbara Kruger, Corita Kent, typographies de fanzines (dont les fanzines riot grrrl). Il servira de référence commune pour tous les blocs.
