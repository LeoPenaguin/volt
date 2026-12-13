// Conventional Commits: `type(scope): subject`, e.g. `feat(engine): add scene progress`.
export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'scope-enum': [2, 'always', ['app', 'engine', 'blocks', 'content', 'ui', 'mobile', 'e2e', 'deps', 'repo']],
  },
}
