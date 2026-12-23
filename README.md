# Volt

L'électricité et l'électronique expliquées à partir de zéro, en présentations animées au scroll. Application mobile (iOS et Android), projet associatif financé par les dons. Nom provisoire.

## Lancer le projet

Prérequis : Node 26 et pnpm.

```sh
pnpm install
pnpm exec playwright install chromium webkit # navigateurs des tests
pnpm dev
```

Les autres commandes (lint, types, tests, build) sont dans [CLAUDE.md](CLAUDE.md#commandes-créées-au-démarrage).

## Documentation

Le produit, le moteur de présentations et la direction artistique sont décrits dans [docs/](docs/README.md).

## Licence

- **Code** : [MIT](LICENSE). Libre de le réutiliser, en gardant la mention d'auteur.
- **Contenu pédagogique** (textes, schémas et illustrations des notions, dans `src/lib/content/` et `static/`) : [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.fr). Partage et adaptation libres avec attribution et sous la même licence, sans usage commercial.
