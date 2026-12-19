# Orbit storefront

FR-01 provides a responsive product catalog. The provisional Orbit brand, generated product imagery and example INR prices are for review. Category links jump to items in the full listing. FR-02 loads individual products from MongoDB. Add to Cart saves IDs and quantities in this browser. The full cart page and quantity controls are pending.

## Run the demo

Use Node.js 24 and npm at the project root. The root, frontend and backend have independent lockfiles.

```sh
npm run install:all
npx playwright install --only-shell chromium
npm run demo
```

Open http://127.0.0.1:4175. The demo runs Vite, Express and a temporary MongoDB process with 18 sample products. Press Ctrl+C to stop. The first run of the demo or database tests can download MongoDB 8.2.11. On Linux use `npx playwright install --with-deps --only-shell chromium` for browser dependencies.

## Develop with a persistent database

1. Start MongoDB locally. The [backend](backend/README.md) defaults to `mongodb://127.0.0.1:27017/commerce_dev`. To use another development database set MONGODB_URI in the backend terminal.
2. Run `npm --prefix backend run seed` to insert missing sample products in that database. Re-run after upgrading from FR-01 to fill missing sample descriptions. Existing values are preserved. Skip seeding for an empty catalog.
3. Run `npm --prefix backend run dev`. In a second terminal run `npm --prefix frontend run dev`. Open the URL printed by Vite. Development and preview proxy /api to the local server on port 4000.
4. To serve a built frontend elsewhere, serve frontend/dist with SPA fallback for /products/:id and proxy /api to Express. Serve the static product images from /products/*.webp.

## Verify changes

Run `npm run verify` for the complete production regression. It stops on the first failed check.

| Root command                                    | Scope                                                                  |
| ----------------------------------------------- | ---------------------------------------------------------------------- |
| `npm run format`, `npm run format:check`        | Format or check the root and both packages.                            |
| `npm run lint`, `npm run typecheck`             | ESLint and TypeScript across all packages.                             |
| `npm run architecture:check`                    | Check application imports across package and product layer boundaries. |
| `npm test`                                      | Run both Vitest suites.                                                |
| `npm run test:unit`, `npm run test:integration` | Run the selected tests in both packages.                               |
| `npm run test:component`, `npm run test:api`    | React component tests and backend Supertest checks, respectively.      |
| `npm run build`                                 | Build the frontend and compile the backend.                            |
| `npm run test:e2e`                              | Run Playwright against the development stack.                          |

The demo can stay open during verification. Playwright uses port 4176 and creates a separate temporary API and database. Run `npm --prefix frontend run verify` or `npm --prefix backend run verify` for one package.

The [workflow](.github/workflows/verify.yml) runs on pushes and pull requests. CI tests the built app with E2E_PREVIEW=1. Inspect screenshots under test-results, the HTML report with `npx playwright show-report` and failure traces with `npx playwright show-trace <path-to-trace.zip>`. CI retains available browser failure artifacts for seven days.

See the [feature map](feature_map.md) for scope, acceptance criteria, test locations and runtime steps. Read [AGENTS.md](AGENTS.md) before changing the project.
