# Together · V0.8.0

Private family PWA foundation for two partners. Development and explicit UAT builds show fictional data. Production builds show empty previews. Profile changes are simulations. Do not enter real household information.

Use Node 24 and npm. No environment variables or service accounts are required.

```sh
npm ci
npm run dev
```

Open http://localhost:5173 and use the header for settings and profile switching. Settings includes the development UAT Center.

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm run build:uat
npx playwright install chromium
npm run e2e
npm run preview
```

With an existing Chromium binary, skip the browser download and use `CHROMIUM=/usr/bin/chromium npm run e2e`. Run browser tests before starting the production preview at http://localhost:4173. Screenshots go to test-results. Only the production build registers the network-only service worker locally. No offline guarantee.

See [requirements](docs/PRODUCT_REQUIREMENTS.md), [architecture](docs/ARCHITECTURE.md), [design](docs/DESIGN_SYSTEM.md), [testing](docs/UAT.md) and [roadmap](docs/ROADMAP.md).

## Temporary Cloudflare Pages UAT configuration

Deployment is on hold. Use an isolated Pages preview origin, separate from any production hostname. Select branch work, repository root, no framework preset, Node 24 (NODE_VERSION=24), npm lockfile installation, build command `npm run build:uat` and output directory `dist-uat`. No secrets, Supabase variables or runtime services are required. Do not configure this command as the production default.

For local static verification run `npm ci`, then `npm run build:uat` and `npm run preview:uat`. Open http://localhost:4174/uat. Refresh /habits, /stock, /shop, /review, /settings and /uat. Pages uses SPA fallback when no top-level 404.html is present. Keep root hosting and fallback enabled.

The default `npm run build` writes dist. Run `npm run preview` for the isolated production check on port 4173. UAT skips worker registration. Production uses a network-only worker without Cache Storage. Keep origins separate to isolate browser storage and registrations. The UAT site has no access control. Treat its contents as public and use only fictional inputs. Results stay on the current browser and origin.
