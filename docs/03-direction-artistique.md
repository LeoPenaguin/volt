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
   - Surtout noir et blanc : bordures épaisses, ombres franches décalées, typographie nette.
   - La couleur est réservée au sens : mettre un élément en évidence, ou signaler un statut (info, warning, error).
   - Les statuts ne reposent pas sur la seule couleur (le décor est déjà très coloré) : icône, motif ou bordure propre à chaque statut.
   - Base technique : shadcn-svelte, restylé en néo-brutaliste. Les ports communautaires « neobrutalism-svelte » et la librairie React neobrutalism.dev servent de références visuelles, pas de dépendances.
   - Les schémas électriques suivent aussi cette couche : traits noirs épais, formes nettes, style néo-brutaliste. Traitement exact à définir.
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

## Jetons de l'interface

Source de vérité des jetons de la couche interface. Ils sont définis dans `src/routes/layout.css` ; toute modification se fait aux deux endroits.

| Jeton             | Valeur    | Usage                                                                                   |
| ----------------- | --------- | --------------------------------------------------------------------------------------- |
| `--ink`           | `#0a0a0a` | Encre : texte, traits, bordures, ombres                                                 |
| `--paper`         | `#fffcf2` | Papier : fond, blanc légèrement chaud comme un imprimé                                  |
| `--highlight`     | `#ffe600` | Jaune surligneur : mise en évidence, toujours texte encre dessus, jamais de texte jaune |
| `--info`          | `#1d4ed8` | Statut info                                                                             |
| `--warning`       | `#b45309` | Statut avertissement                                                                    |
| `--error`         | `#b91c1c` | Statut erreur                                                                           |
| `--border-width`  | `3px`     | Épaisseur des cadres                                                                    |
| `--shadow-offset` | `4px`     | Décalage de l'ombre dure                                                                |
| `--radius`        | `0`       | Coins droits partout                                                                    |

- Les couleurs de statut passent le contraste AA en texte sur le papier. Elles s'utilisent en bordure, icône ou texte, toujours avec une icône.
- Classes Tailwind : `frame` (cadre d'encre), `shadow-hard` (ombre dure), `bg-highlight`, `text-info`, `border-warning`, `text-error`. Un mot surligné s'écrit `<mark>`.
- Élément cliquable : cadre et ombre dure ; au survol il passe au jaune, à l'appui il s'enfonce (l'ombre disparaît, l'élément glisse de 4 px).
- Focus clavier : contour d'encre de 3 px, décalé de 2 px.
- Les variables de shadcn-svelte (`--background`, `--primary`, `--border`…) pointent vers ces jetons. Un composant ajouté par sa CLI hérite donc des couleurs et des coins droits ; ses bordures fines et ses ombres douces sont à remplacer par `frame` et `shadow-hard` en l'ajoutant.
- Pas de mode sombre pour l'instant.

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
