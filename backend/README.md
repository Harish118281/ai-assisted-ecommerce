# Backend verification

This independent npm package includes ESLint for Node, Prettier, TypeScript, Vitest in the Node environment, Supertest and its type declarations. It has no server framework or application routes.

Run `npm ci` here after checkout, or use `npm run install:all` at the project root. Run `npm run verify` here to check formatting, lint, types, tests and build for this package.

| Location             | Command                    | Purpose                                            |
| -------------------- | -------------------------- | -------------------------------------------------- |
| `src/`               | `npm run build`            | Compile server code into `dist/` with TypeScript.  |
| `tests/unit/`        | `npm run test:unit`        | Check an individual behavior or error case.        |
| `tests/integration/` | `npm run test:integration` | Check interacting server modules.                  |
| `tests/api/`         | `npm run test:api`         | Use Supertest with a real compatible HTTP handler. |
| All tests            | `npm test`                 | Run every discovered Vitest test.                  |

Use `.test.ts` or `.spec.ts` for tests. JavaScript is also supported. Run `npm run format`, `npm run format:check`, `npm run lint` and `npm run typecheck` individually as needed.

## Pending application behavior

With no source files or tests, the runner prints `PENDING`. This counts as zero backend application tests. As soon as source exists, Vitest must find tests or the command fails. A new suite runs as soon as it contains tests. The build becomes active when there is source to compile.

With the first real HTTP handler, import `request` from `supertest` and pass the handler to `request(app)`. Check status and body for a valid request and a documented error. If the chosen framework needs its own client, use its supported integration method. Use isolated data and close any resources opened by the suite.

Once there is a runnable service, add its lifecycle to root Playwright setup. Add live API checks with the request fixture and browser journeys under `../e2e/`.
