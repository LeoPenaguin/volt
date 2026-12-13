# TODO

Points à surveiller et limites connues. Supprimer un point une fois traité.

Les raccourcis assumés du code portent un commentaire `ponytail:` (`grep -rn "ponytail:" src`).

## À décider avec le propriétaire

- [ ] **Hébergement** du site statique et déploiement automatique depuis les releases.
- [ ] **Budget de performance** automatisé (Lighthouse CI ou équivalent).
- [ ] **`FUNDING.yml`** quand le lien de dons existera.
- [ ] **Identifiant de l'app** (`appId` dans `capacitor.config.ts`, provisoirement `org.volt.app`) : à fixer avant la première publication sur les stores, il ne change plus ensuite.

- [ ] **Place de la calculette** : retirée de l'introduction, jugée prématurée (voir `docs/01-cadrage.md`). À placer dans une notion, une fois les grandeurs expliquées (par exemple la puissance).

## À surveiller

- **Notion « La tension »** : début en brouillon (schéma du circuit d'eau et une scène) pour faire tourner le bloc schéma. Textes à relire, notion à écrire.
- **Glossaire** : définitions en brouillon, à relire. Encore absents : l'illustration de l'analogie dans les fiches, la page Lexique.
- **Présentations, encore absent** : sauvegarde de la progression, badges, barre d'état masquée pendant la lecture dans l'appli Capacitor.
- **E2E sous WebKit** : le serveur de dev affiche « Importing a module script failed » quand un test change de page par un clic. Absent avec le build de production ; les tests passent.

- **Android non vérifié** : pas de SDK Android sur la machine de développement. Installer Android Studio, puis `pnpm mobile:sync && pnpm exec cap run android`.

- **Favicon** : celui de Svelte, posé par le générateur, à remplacer par celui de Volt.
