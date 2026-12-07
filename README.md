# Healers Integrated Wellness Center

React + Vite + Tailwind CSS site for Healers Integrated Wellness Center.

## Package manager

This project uses **Bun** only. `bun.lock` is the source of truth and the Bun
version is pinned to `1.4.4` via `packageManager` in `package.json` (and
`.bun-version` for version managers).

Do not add a `package-lock.json` back to the project. Mixing npm and Bun
lockfiles causes Cloudflare to install a different dependency tree than the one
used locally.

```bash
bun install
bun run dev       # http://localhost:3000
bun run build     # outputs to dist/
bun run preview   # http://localhost:4173
```

## Deploy to Cloudflare Pages

### Git integration (recommended)

In the Cloudflare Pages project settings use:

| Setting | Value |
| --- | --- |
| Framework preset | Vite |
| Build command | `bun run build` |
| Build output directory | `dist` |
| Root directory | `/` (leave blank) |
| Build system | Version 3 |

The committed `wrangler.toml` sets `pages_build_output_dir = "dist"` and the
SPA fallback is handled by `public/_redirects`, so client-side routes such as
`/about` and `/contact` work on direct visits and refreshes.

`package.json` already includes `"packageManager": "bun@1.4.4"`. If your
Cloudflare project uses an older build image, also add the build environment
variable `BUN_VERSION=1.4.4`. The lockfile is `lockfileVersion` 2, which requires
Bun 1.4+.

### Direct upload with Wrangler

```bash
bunx wrangler login
bun run deploy
```

`bun run deploy` builds the site and uploads `dist` with Wrangler. If your
Cloudflare Pages project is not named `healer`, update the `name` in
`wrangler.toml` before deploying.

If the Cloudflare build log shows `npm install` instead of `bun install`, set
the build variable `SKIP_DEPENDENCY_INSTALL=true`, pin `BUN_VERSION=1.4.4`, and
use this build command instead:

```bash
bun install --frozen-lockfile && bun run build
```
