# TODO

Points à surveiller et limites connues. Supprimer un point une fois traité.

Les raccourcis assumés du code portent un commentaire `ponytail:` (`grep -rn "ponytail:" src`).

## À décider avec le propriétaire

- [ ] **Licence** du code et du contenu (le contenu pédagogique peut avoir une licence différente, par exemple Creative Commons), puis `LICENSE`.
- [ ] **Hébergement** du site statique et déploiement automatique depuis les releases.
- [ ] **Budget de performance** automatisé (Lighthouse CI ou équivalent).
- [ ] **Protection de `main`** sur GitHub : PR obligatoires, CI verte. Créer aussi le secret `RELEASE_PLEASE_TOKEN`.
- [ ] **`FUNDING.yml`** quand le lien de dons existera.
- [ ] **Identifiant de l'app** (`appId` dans `capacitor.config.ts`, provisoirement `org.volt.app`) : à fixer avant la première publication sur les stores, il ne change plus ensuite.

## À surveiller

- **Android non vérifié** : pas de SDK Android sur la machine de développement. Installer Android Studio, puis `pnpm mobile:sync && pnpm exec cap run android`.

- **Favicon** : celui de Svelte, posé par le générateur, à remplacer par celui de Volt.
- **Police** : Inter, posée par l'init de shadcn-svelte, à revoir avec le thème néo-brutaliste.
