# Verify a change

Use npm and Node.js 24 to match CI. The supported Node range is 22.18 or later in the 22.x line, or 24 and above. The root, frontend and backend are independent npm packages. Each has its own lockfile.

## Install and verify

Run these commands at the project root.

```sh
npm run install:all
npx playwright install --only-shell chromium
npm run verify
```

On Linux, use `npx playwright install --with-deps --only-shell chromium` to include browser system libraries. Repeat browser installation when Playwright changes.

`npm run verify` stops on the first failed check. It checks formatting, lint, types, tests and builds, then runs Playwright against the production preview. The current app is the React starter. The [backend checks](backend/README.md) report missing application code as pending.

## Run a specific check

| Root command               | Scope                                                                     |
| -------------------------- | ------------------------------------------------------------------------- |
| `npm run format`           | Format root files and both packages.                                      |
| `npm run format:check`     | Check formatting without writing files.                                   |
| `npm run lint`             | Check root tooling, frontend and backend. ESLint warnings fail the check. |
| `npm run typecheck`        | Check all three TypeScript configurations.                                |
| `npm test`                 | Run the frontend and backend Vitest suites.                               |
| `npm run test:unit`        | Run unit tests in both packages.                                          |
| `npm run test:component`   | Run React component tests.                                                |
| `npm run test:integration` | Run integration tests in both packages.                                   |
| `npm run test:api`         | Run backend API tests.                                                    |
| `npm run build`            | Build the frontend and any backend source.                                |
| `npm run test:e2e`         | Run desktop and mobile Chromium against the development server.           |

Use `npm --prefix frontend run verify` or `npm --prefix backend run verify` to check one package. Run browser checks from the root.

## Verify a feature

1. Add an observable behavior test under `frontend/tests/unit`, `frontend/tests/component`, or `frontend/tests/integration`. Use `.test.ts` or `.test.tsx`. Prefer roles and accessible names.
2. Add server tests in the appropriate [backend suite](backend/README.md) when the feature uses server behavior.
3. Put browser journeys in `e2e/*.spec.ts`. Import `test` and `expect` from `./test.ts`. The page fixture catches console errors, uncaught exceptions, failed requests, and HTTP status codes of 400 or higher.
4. Confirm the test detects the missing behavior. Implement the change, run the affected suites, then run `npm run verify`. Replace the starter expectations when the starter UI changes.

Playwright starts and closes Vite on `127.0.0.1:4175`. A port conflict fails setup. It checks a 1280 by 800 desktop and a 390 by 844 touch viewport. The backend has no server to start yet.

## Diagnose a failure

Run `npx playwright show-report` from the root. Find screenshots and traces in `test-results/`. Inspect a trace with `npx playwright show-trace <path-to-trace.zip>`.

The [GitHub Actions workflow](.github/workflows/verify.yml) runs on pushes and pull requests. It installs all three lockfiles, runs each check, installs Chromium, and tests the production build. On failure it uploads available browser reports, screenshots and traces as `playwright-failure` for seven days. Check the failed step log for errors before browser startup.
