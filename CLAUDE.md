## Agent skills

### Issue tracker

Issues are tracked in GitHub Issues for `conor-ob/cv` via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Uses the five default triage labels (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one root `GLOSSARY.md` plus `docs/adr/`. See `docs/agents/domain.md`.

## Commands

Run from the repo root. The toolchain is Vite+ (`vp`); see `docs/adr/0001-vite-plus-toolchain.md`.

- `pnpm vp check`: format check, lint with type-aware rules and a typecheck of the TS files, read-only. Run before committing.
- `pnpm format`: apply Oxfmt formatting, including `.astro` files and Tailwind class order.
- `pnpm lint`: Oxlint plus sherif.
- `pnpm typecheck`: `astro check` for the site.
- `pnpm build`: build the site to `apps/web/dist/`.
- `pnpm test`: Vitest.

CI runs `.github/scripts/check-single-vite-plus-core.sh`, `pnpm vp check`, `pnpm sherif`, `pnpm typecheck`, `pnpm build` and `pnpm test`, each as its own step. There is no aggregate `check` script.
