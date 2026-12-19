# AI-Assisted E-Commerce Website

Build only the approved feature. Read this file, applicable nested instructions and the root feature_map.md before implementation. The feature map owns the nine requirements and their status.

## Boundaries

- Keep React, Vite and Tailwind UI in frontend/src. Group behavior by feature. Fetch through the public HTTP API. Validate external data before display.
- Keep Express routes, services and Mongoose persistence in backend/src/modules. Keep HTTP concerns out of data access. Store INR prices as integer paise. Keep secrets and connection strings on the server.
- Use strict TypeScript, explicit imports, Prettier and ESLint. Keep the three npm packages independent. Install only necessary dependencies in the owning package and commit its lockfile. Do not introduce workspaces without approval.

## Development and verification

- Use Node 24 and npm. From root run `npm run install:all` and `npx playwright install --only-shell chromium`. For development see README.md for database setup. Run `npm --prefix backend run dev` and `npm --prefix frontend run dev` in separate terminals.
- Inspect requirements, references, dependencies and baseline before changes. Explain scope, affected files, acceptance criteria and deferred interactions. Write behavior tests first where practical.
- Keep frontend unit, component and integration tests in frontend/tests. Keep backend unit, database integration and Supertest tests in backend/tests. Use isolated test databases. Never seed or clear a personal database from tests.
- Run `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm run architecture:check`, `npm test`, `npm run build` and `npm run test:e2e` as appropriate. Run `npm run verify` for the full production regression. Keep CI aligned.
- Use the root e2e/test.ts fixture for browser flows. Check real startup, data, interactions, error states, console, network and desktop, tablet and mobile layouts. Inspect screenshots and traces on failure. Fix root causes and rerun. Do not bypass checks.
- Review the diff and evidence. Mark a feature VERIFIED only after all criteria and required checks pass. Update feature_map.md after implementation and verification, including limitations. Update this file only when shared architecture, tooling, conventions or workflow change. Stop at the approved feature. Do not push without authorization.
