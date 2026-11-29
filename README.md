# cv

Source for [cv.conorob.me](https://cv.conorob.me), a static CV site built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).

## Layout

The repo is a [pnpm workspace](https://pnpm.io/workspaces). The site is its only package, `@cv/web`:

```txt
apps/web/          the site: Astro source, content, public assets, Dockerfile and Caddyfile
.railway/          Railway infrastructure as code
.github/           CI and deploy workflows
docs/              agent and domain docs
```

The root holds only repo-wide config: the workspace manifest, lockfile, Biome, Renovate and agent instructions.

## Development

Requires Node 26+ (see `.nvmrc`) and pnpm (version pinned via `packageManager`, run `corepack enable` once).

Run these from the repo root. Site scripts are delegated to `@cv/web` (`pnpm --filter @cv/web <script>`); lint and format run Biome across the whole repo.

| Command          | Action                                          |
| :--------------- | :---------------------------------------------- |
| `pnpm install`   | Install dependencies for the whole workspace    |
| `pnpm dev`       | Start the dev server at `localhost:4321`        |
| `pnpm build`     | Build the site to `apps/web/dist/`              |
| `pnpm preview`   | Preview the production build locally            |
| `pnpm lint`      | Lint and format check with Biome                |
| `pnpm format`    | Apply Biome formatting and safe lint fixes      |
| `pnpm typecheck` | Type-check with `astro check` and `tsc`         |
| `pnpm test`      | Run the site's tests (none yet)                 |
| `pnpm check`     | Run `lint` and `typecheck`                      |

## Content

All CV content lives in `apps/web/src/content` as Markdown and YAML files, with schemas defined in `apps/web/src/content.config.ts`. Technology badge icons use [Iconify](https://icon-sets.iconify.design) class names (e.g. `icon-[logos--aws]`).

## Deployment

The site is deployed on [Railway](https://railway.com) from `apps/web/Dockerfile`: a Node stage installs the workspace from the lockfile and builds the site, and [Caddy](https://caddyserver.com) serves `apps/web/dist/` on `$PORT`. The image builds with the repo root as its context so it can see the workspace lockfile. Railway infrastructure is defined in `.railway/railway.ts` (see `.railway/README.md`).

To run the production image locally, from the repo root:

```sh
docker build --file apps/web/Dockerfile -t cv .
docker run --rm -p 8080:8080 cv
```

## Inspiration

- https://github.com/srleom/astro-theme-resume: https://astro-theme-resume.vercel.app
- https://github.com/KonradSzwarc/devscard: https://devscard.netlify.app
- https://github.com/henriqgoncalvs/website: https://www.henriqgoncalvs.com
- https://github.com/coding-in-public/astro-content-collections-overview: https://youtu.be/Fcw4c3wzm7I?si=SIm2OMsDeCRtsy42

## TODO

- [x] fix error when processing images with sharp image service
- [x] add dynamic year in footer
- [ ] add save pdf button
