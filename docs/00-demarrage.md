# Démarrage du projet

Ce que Claude Code met en place **avant toute fonctionnalité**, dans cet ordre. Chaque étape se termine par une vérification qui passe. Le dépôt voisin `../pixelnul` sert de modèle : ses fichiers sont cités quand il faut s'en inspirer. Adapter, ne pas copier aveuglément (Pixel Nul a un serveur Go et une app Vite sans SvelteKit ; Volt n'a pas de serveur pour l'instant).

Les versions des outils ne sont pas figées ici : prendre les dernières versions stables au moment de l'installation.

## 1. Dépôt et bases

- `git init`, branche `main`.
- `.gitignore` (node_modules, build, `.svelte-kit`, coverage, playwright-report, test-results, `.env`, `*.local`, `.DS_Store`). Modèle : `../pixelnul/.gitignore`.
- `.editorconfig` : espaces, indentation 2, LF, UTF-8, ligne finale, pas d'espaces de fin sauf en Markdown. Modèle : `../pixelnul/.editorconfig`.
- `README.md` court (quoi, comment lancer, lien vers `docs/`), `LICENSE` (code sous MIT, contenu pédagogique sous CC BY-NC-SA 4.0, précisé dans le README), `SECURITY.md` (signalement privé via GitHub), `TODO.md` (points à surveiller, limites connues), `version.txt` (`0.0.0`).
- Garder `docs/README.md` comme sommaire numéroté des docs, comme `../pixelnul/docs/README.md`.

**Vérification :** `git status` propre après le premier commit (avec accord).

## 2. Application

- SvelteKit + Svelte 5 + TypeScript, pnpm, `adapter-static` (prérendu de toutes les pages).
- Tailwind CSS v4 via `@tailwindcss/vite`.
- shadcn-svelte initialisé (`components.json`), composants dans `src/lib/components/ui/`. Modèle : `../pixelnul/web/components.json`.
- Alias `#lib` (imports Node `package.json#imports` ; SvelteKit 3 a retiré `$lib`) ; arborescence cible de `CLAUDE.md` créée au fur et à mesure, pas de dossiers vides.
- Une page d'accueil minimale qui affiche « Volt », pour valider la chaîne.

**Vérification :** `pnpm dev` affiche la page ; `pnpm build` produit un site statique.

## 3. Qualité du code

Modèle principal : `../pixelnul/web/eslint.config.js`, `.prettierrc.json`, `.prettierignore`, `../pixelnul/.markdownlint-cli2.jsonc`.

- **Prettier** : sans point-virgule, guillemets simples, largeur 120, `prettier-plugin-svelte`.
- **ESLint strict** : `typescript-eslint` `strictTypeChecked` + `stylisticTypeChecked`, `eslint-plugin-svelte` recommandé, `eslint-plugin-better-tailwindcss` (classes canoniques, pas de conflit), `eslint-config-prettier`. Reprendre les règles de cohérence, de taille et de nommage de Pixel Nul, en adaptant `id-length` et `id-denylist` au vocabulaire de Volt. Exemptions pour les tests et pour `src/lib/components/ui/**`.
- **svelte-check** + `tsc` en mode strict (`pnpm check`).
- **markdownlint-cli2** sur tous les `*.md` (lignes non coupées, `CHANGELOG.md` ignoré).
- Scripts `lint` (prettier --check, eslint, markdownlint) et `format` (corrections auto).

**Vérification :** `pnpm lint` et `pnpm check` passent sur le projet vide.

## 4. Tests

Modèle : `../pixelnul/web/vite.config.ts` (bloc `test`) et `../pixelnul/web/playwright.config.ts`.

- **Vitest en browser mode** (Chromium headless via `@vitest/browser-playwright`), `vitest-browser-svelte`, couverture v8 avec seuils à **100 %**.
- **Playwright** pour l'e2e : projets `mobile` (Pixel 7) et `mobile-ios` (un iPhone), le second seul en local, `reducedMotion: 'reduce'`, `forbidOnly` en CI, traces conservées en cas d'échec, serveur de dev sur un port dédié aux tests.
- **axe-core** (`@axe-core/playwright`) : un test d'accessibilité WCAG 2.2 AA.
- Un premier test unitaire et un premier test e2e sur la page minimale.

**Vérification :** `pnpm test` (100 %) et `pnpm test:e2e` passent.

## 5. Git hooks et commits

Modèle : `../pixelnul/web/.husky/` et `../pixelnul/web/commitlint.config.js`.

- **Husky**, installé par `pnpm install` (script `prepare`).
- **pre-commit** : `pnpm lint && pnpm check`.
- **commit-msg** : commitlint, `@commitlint/config-conventional`, scopes `app`, `engine`, `blocks`, `content`, `ui`, `mobile`, `e2e`, `deps`, `repo`.
- **pre-push** : nom de branche `<type>/<kebab-case>` (sauf `main`), puis `pnpm test`. Les e2e, trop longs à chaque push, sont laissés à la CI.

**Vérification :** un commit au message invalide est refusé ; un push depuis une branche mal nommée est refusé.

## 6. GitHub

Modèle : `../pixelnul/.github/`.

- **CI** (`ci.yml`) : mêmes vérifications que les hooks, plus les e2e (install figé, lint, check, test, e2e), pour qu'un hook contourné ne passe pas. Les PR qui ne touchent que du Markdown sautent les vérifications de code (filtre de chemins), Markdown toujours linté.
- **release-please** (`release-please.yml`) : PR de release tenue à jour depuis les Conventional Commits, `CHANGELOG.md` et `version.txt`. Réglages dans `release-please-config.json` (avant 1.0, `feat` donne une mineure) et version courante dans `.release-please-manifest.json`. Jeton dédié `RELEASE_PLEASE_TOKEN` (pas `GITHUB_TOKEN`). Dépôt réglé en fusion squash seule, titre de PR comme message, branches supprimées après fusion.
- **Dependabot** hebdomadaire, groupé : npm (minor + patch) et GitHub Actions, préfixe `chore` avec scope.
- **Modèle de PR** : Pourquoi / Ce qui change / Hors de cette PR / Vérifications.
- **Modèles d'issues** en français et au vouvoiement (les utilisateurs les lisent) : Bug, Idée ; issues vides désactivées ; lien vers le signalement de faille privé.
- **`FUNDING.yml`** quand le lien de dons existera.
- Protection de `main` par un ruleset GitHub (dépôt public) : ni suppression ni force-push, PR fusionnées en squash obligatoires, job CI `web` vert. Signalement privé de faille activé.

**Vérification :** la CI passe sur une première PR.

## 7. Éditeur

Modèle : `../pixelnul/.vscode/`.

- `.vscode/settings.json` : suggestions de classes Tailwind canoniques.
- `.vscode/extensions.json` : Svelte, ESLint, Prettier, Tailwind CSS IntelliSense.

## 8. Mobile (Capacitor)

Après que le web tourne, pas avant.

- Capacitor initialisé sur le dossier de build statique, projets `ios/` et `android/` versionnés.
- Scripts pour synchroniser et ouvrir les projets natifs.
- Barre d'état et zones sûres gérées par `SystemBars`, intégré à Capacitor (pas de plugin `@capacitor/status-bar`), et `viewport-fit=cover` ; vérification sur un appareil Android milieu de gamme et un iPhone.

**Vérification :** l'app s'ouvre sur un simulateur iOS et un émulateur Android.

## 9. Ensuite seulement

1. Prototype de performance : une scène chargée (animations au scroll, parallaxe), testée sur plusieurs téléphones. **Reporté** : la fluidité sera vérifiée sur les vraies scènes, sur Android milieu de gamme.
2. Thème néo-brutaliste des composants shadcn-svelte (variables CSS : encre, papier, bordure, ombre dure, rayon), documenté dans `docs/03-direction-artistique.md` comme source de vérité des jetons. **Fait.**
3. Moteur de présentations et premiers blocs, puis le storyboard de l'introduction.

## À proposer au propriétaire, sans l'installer d'office

- Budget de performance automatisé (Lighthouse CI ou équivalent).
- Hébergement du site statique et déploiement automatique depuis les releases.
