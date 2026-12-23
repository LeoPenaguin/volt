# Volt : cadrage du MVP

Version du 13 décembre 2026.

## Vision et message

Une application pour comprendre l'électricité et l'électronique à partir de zéro : ce qu'est un volt, un watt, un hertz, et comment fonctionnent les objets qui nous entourent.

- **Message** : ouvrir les boîtes noires. Comprendre nos appareils pour les garder plus longtemps, les réparer, en fabriquer, et moins racheter. Démarche écologique et anti-surconsommation, sans discours centré sur les économies d'argent.
- **Public** : toute personne sans bagage technique, y compris fâchée avec les maths. Aussi bien quelqu'un qui veut réparer un appareil que quelqu'un qui veut monter un Arduino.
- **Esprit** : pas l'école. On explore librement, sans ordre imposé, et on approfondit si on veut.
- **Vision long terme** : guides de réparation et de montage interactifs (étapes, points d'attention, niveau de danger), du grille-pain au synthétiseur. Atelier virtuel complet.

## Principe fondateur : les maths

Multiplier et diviser suffisent. C'est dit dès la présentation d'introduction.

- L'intuition d'abord, la formule ensuite, comme résumé de ce qui a été compris.
- Les formules sont en option, dans des notes repliables.
- Une calculette intégrée : deux valeurs entrées, la troisième calculée.

## Structure de l'appli

### Accueil

Une page riche :

1. En haut, une grille de cartes soignées, une par notion, visibles dès l'arrivée : une petite image, le titre et le temps moyen de lecture, plus une phrase de résumé quand l'écran est assez large. Toujours sur deux colonnes, téléphone compris. Pas de carte des concepts en constellation. Tout en haut, un cours à part, sans numéro et sur les deux colonnes, présente l'application et sa raison d'être.
2. Plus bas, d'autres sections ou grilles : informations pratiques sur l'application, liens utiles, appel aux dons, et plus tard les parties pratiques (réparer, fabriquer, outils).

L'accueil est plus calme visuellement que les présentations, mais en porte déjà les signes (couleurs, formes).

### Notions

Chaque carte ouvre une présentation animée au scroll, dans une feuille qui monte par-dessus l'accueil. Aucun ordre imposé, de simples indications (« ça aide d'avoir vu le volt avant »).

### Présentations en feuille

- La présentation s'ouvre dans une feuille modale qui monte du bas et s'arrête sous la marque (le logo et « Volt », en petit). L'accueil reste dessous, à l'endroit où on l'avait laissé, caché par un fond uni. La croix, Échap, le Retour du système ou un toucher au-dessus de la feuille la referment ; pas de glissement. Ouvrir l'adresse d'un cours affiche directement l'accueil avec la feuille ouverte.
- Chaque scène fait la hauteur exacte de la feuille (`--scene-height` : l'écran moins le haut de l'accueil).
- Pas de barre d'onglets ni de menu pendant la lecture : une fine barre de progression et un bouton discret pour sortir.
- Marges `safe-area` pour l'encoche et la barre d'accueil.
- Dans l'appli Capacitor, barre d'état masquée pendant la lecture.

### Liens dans les présentations

- **Mot cliquable** : chaque terme technique ouvre une petite fiche (définition en une phrase, image de l'analogie), sans lien qui fasse quitter le cours.
- **Lien vers un passage précis** : renvoie à la bonne scène de la bonne présentation.
- **Formule repliée** : sous « La formule », la version en symboles d'un calcul que la scène vient de faire en mots. Rien d'autre (voir la règle dans [le moteur](02-moteur-presentations.md#la-formule-repliée)).

### Référence

Un onglet accessible en un geste :

- le lexique (généré depuis le glossaire central)
- un mémo des formules, avec la calculette
- les ordres de grandeur (ce que consomme une LED, un four)
- les symboles des schémas électriques
- les règles de sécurité

D'autres ressources s'y ajouteront.

## Contenu du MVP

Un cours à part sur l'application, une présentation d'introduction et douze notions. Les textes font foi dans `src/lib/content/notions/` ; l'ordre est celui de `notions.json`.

### Pourquoi Volt ? (cours à part)

Nos appareils sont des boîtes noires ; Volt est né de l'envie de les ouvrir. Ce que comprendre change (garder, réparer, fabriquer, racheter moins), comment se lit l'application, le projet associatif et les dons. Aucun mot technique.

### Introduction

1. « L'électricité est partout. On la voit rarement. »
2. « Volt, ampère, watt, hertz » : quatre mots sur chaque étiquette, rarement expliqués. Chacun a son cours.
3. « Deux opérations suffisent pour tout comprendre ici : multiplier et diviser. »
4. Des exemples du quotidien, sans vocabulaire technique : « 10 % de batterie par heure × 5 heures = 50 %. On multiplie. 100 % ÷ 10 % par heure = 10 heures. On divise. », chaque calcul sur sa ligne
5. « Les cours suivent un ordre conseillé, jamais imposé : chacun peut s'ouvrir en premier. » Retour à la grille.

Pas de calculette dans l'introduction : c'est trop tôt. Tension, courant, puissance, 230 V, 10 A et un calcul, avant même la première notion, font peur au lieu de rassurer. L'introduction doit rester légère ; les grandeurs et les calculs viennent pas à pas, dans les notions.

### Les douze notions

1. Qu'est-ce que l'électricité ? (les charges, les électrons)
2. Le circuit
3. La tension (volt)
4. Le courant (ampère)
5. La résistance (ohm)
6. La puissance (watt)
7. L'énergie (wattheure)
8. Continu et alternatif (hertz)
9. Court-circuit et sécurité
10. Lire une étiquette
11. Ouvrir un appareil
12. **Les étages de l'électronique** : électrique, électromécanique, électronique, numérique, logiciel. Chaque étage est fait de l'étage du dessous. En fin de parcours, pour situer ce qui a été vu et ce qui vient après.

_Lire un schéma_ viendra plus tard.

L'application le dit clairement : elle explique en détail les étages électrique, électromécanique et électronique. Le numérique et le logiciel sont présentés pour situer, pas approfondis.

Fil conducteur : l'analogie de l'eau (tension = pression, courant = débit, résistance = tuyau plus ou moins étroit). Les objets du quotidien servent d'exemples ponctuels, sans que l'appli soit centrée sur la maison.

### Mini-ateliers

Les notions intègrent des mini-ateliers : un petit plateau où l'on manipule un circuit simple (par exemple ajouter une résistance pour éviter de griller une LED). Sur téléphone, des circuits préparés où l'on change une valeur ou coupe un fil.

## Engagement

- Rendez-vous quotidien, inspiré de Duolingo : revenir chaque jour découvrir ou revoir quelque chose.
- Badges : « première notion explorée », « 3 notions explorées », etc.
- Version douce : on fête ce qui a été fait, sans punir ce qui a été manqué. Pas de série perdue ni de message culpabilisant.

## Modèle : association et dons

L'application se présente comme une association et vit des dons, sur le modèle de Medito.

- L'appli n'existe que sur iOS et Android, pas en site web.
- Les dons passent par la page Ko-fi de Volt (`DONATION_URL` dans `src/lib/donation.ts`), ouverte dans le navigateur du système, jamais dans l'appli. Un don ne débloque rien : ni contenu, ni badge, ni fonction.
- Les stores encadrent les liens de don : Google Play n'accepte un lien externe que si la somme revient entièrement au créateur et ne donne accès à rien de numérique ; l'App Store a ses propres règles. Un réglage par plateforme, `DONATIONS_ENABLED`, coupe les trois emplacements d'un coup ; il est activé sur iOS et sur Android.
- Trois emplacements, jamais pendant qu'on apprend : une pilule à côté du nom sur l'accueil, un bandeau après la deuxième rangée de tuiles (masquable 30 jours), une carte entre deux cours (une fois par jour au plus). Détails dans « Les appels aux dons » de la direction artistique et dans le moteur.

## Hors MVP

- Comptes utilisateurs
- Guides de réparation et de démontage
- Projets à fabriquer (Arduino, LED qui clignote)
- Atelier virtuel complet : plateau libre où placer et relier des composants, avec simulation du circuit. Pensé d'abord pour tablette et ordinateur. Version libre du bloc mini-atelier.
- Communauté et contributions

## Questions ouvertes

- [x] Nombre de notions : douze et une introduction, validé
- [ ] Contenu des grilles pratiques (réparer, fabriquer, outils) dans les sections basses de l'accueil
- [ ] Nom définitif (« Volt » est provisoire)
- [ ] Statut juridique de l'association
- [ ] Fluidité vérifiée sur plusieurs téléphones Android et iOS, sur les vraies scènes (le prototype dédié est abandonné)
- [ ] Premier storyboard : l'introduction
