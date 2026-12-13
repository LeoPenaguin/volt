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

## Le mouvement

- Dans les présentations, des éléments arrivent et repartent en continu : rythme dynamique, presque hypnotique. Le plaisir de suivre fait partie de l'objectif.
- Parallaxe légère quand on incline le téléphone : les couches du collage bougent à des vitesses différentes.

## Accessibilité

- `prefers-reduced-motion` : parallaxe coupée, mouvements calmés.
- Texte toujours lisible, contraste suffisant malgré les couleurs vives.

## Références à rassembler

Moodboard à constituer : affiches punk, Roy Lichtenstein, Barbara Kruger, typographies de fanzines. Il servira de référence commune pour tous les blocs.
