# Contributing

Thanks for helping. The kit targets React 19, Next 16 and strict CSP, so keep those constraints in mind.

## Setup

```bash
npm ci
npm run storybook        # develop components at http://localhost:6006
```

## Before opening a PR

```bash
npm run verify           # lint, typecheck, unit tests, build, dist check
npm run test:a11y        # axe + gestures against Storybook (needs a build-storybook first)
npm run test:visual      # Playwright screenshots, light/dark x iOS/Android
```

- No inline styles (`style=""`) and no eval: set dynamic values as CSS variables via the CSSOM.
- Add or update a story and a test for every new component or prop.
- Visual baselines are per platform. If a visual change is intentional, run the "Update visual baselines" workflow and commit its artifact.
- Size budgets are enforced by `npm run size`.

## Changesets and releases

User-facing changes need a changeset: run `npm run changeset`, pick the bump, describe the change. Docs-only, CI and test-only changes do not need one. Do not edit `CHANGELOG.md` or bump versions by hand; the release workflow does it.

## Commits and PRs

Conventional commits (`feat:`, `fix:`, `docs:`, `chore:` ...). Open a PR against `main`; CI must be green.

## Conduct

Be respectful and constructive. Harassment and personal attacks are not tolerated; maintainers may remove comments and block repeat offenders.
