# Vite+ toolchain in a pnpm workspace

Agreed 2026-11-29.

The repo is a pnpm workspace (`apps/*`) using Vite+: `vp run` for workspace tasks, Vitest for tests, and Oxlint (with type-aware rules) and Oxfmt for linting and formatting, all configured in the root `vite.config.ts`. Alongside it: pnpm catalogs in strict mode and `sherif`. The setup is copied from conor-ob/recipes, which runs the same stack (a static Astro 7 and Tailwind 4 site in `apps/web`).

## Considered options

- **Turborepo and Biome**, the more common pairing: a single static site gets little from Turborepo's caching, and Vite+ replaces several separately versioned tools with one. Astro is built on Vite too, so the site and the tooling share an engine. recipes had already proved the setup on the same stack.

## Consequences

- Vite+ is alpha, so its version is pinned exactly. Renovate moves `vite-plus`, its core and the `vite` alias as one PR after a 7-day wait, through the shared `github>conor-ob/renovate-config:vite-plus` preset, and CI fails if the lockfile ends up with two cores (`.github/scripts/check-single-vite-plus-core.sh`). Every tool inside it exists on its own, so the wrapper can be swapped out without reworking the setup.
- The usual Vite+ setup forces every `vite@*` onto `@voidzero-dev/vite-plus-core` with a pnpm override. That override may hand Astro a Vite major it doesn't expect. If it does, the site is exempted and keeps Astro's own Vite.
  - Checked 2026-11-29: no exemption is needed. Astro 7.4.13 asks for Vite `^8.3.8`, and vite-plus-core 8.3.8000 bundles Vite 8.3.8. The core is numbered after the Vite it bundles, so its major is Vite's major. `astro build` runs cleanly on it, without warnings, and the built site is the same as before the switch apart from reordered Tailwind classes and the reformatted inline theme script, with byte-identical CSS. Check again when upgrading either one, and exempt the site if their Vite majors split.
- The site is typechecked with `astro check`, which runs on Astro's language server. That needs TypeScript's JavaScript API, which TypeScript 7 doesn't have yet. So the site uses TypeScript 6, through the `web` pnpm catalog, Move it to a main-catalog TypeScript once `@astrojs/check` supports 7. `astro check` covers the site's `.ts` files as well as its `.astro` files, so there's no separate `tsc` run.
- The site's tsconfig extends Astro's `astro/tsconfigs/strictest`, not the `@total-typescript/tsconfig` base recipes uses. recipes needs one base shared by its packages; cv has only the site, and Astro's preset tracks what Astro needs without the overrides the generic base required (`moduleResolution`, `include`, a `.ts` config file). It's also the stricter of the two. The only addition is `types: ["astro/client"]`, so type-aware linting resolves `astro:content` on a fresh checkout before `astro check` has generated `.astro/`.
- Oxfmt formats `.astro` files through its `astro` option, which runs prettier-plugin-astro. That needs `@astrojs/compiler-rs` at runtime and Oxfmt doesn't bundle it, so it's a root dev dependency. Oxfmt's `sortTailwindcss` sorts classes in the order Tailwind's own Prettier plugin uses, reading the site's `globals.css` for its theme and plugins.
- Vite+ has no equivalent of `turbo prune --docker` yet (`vp prune` is future work in its Docker RFC), so the site's Docker image installs the whole workspace. With one package, all it could drop is the root dev tooling. Look at this choice again if cv ever has several deployable packages.
