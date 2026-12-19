# Product listing API

Use Node.js 24 and npm. From the project root, see the [setup guide](../README.md) for the isolated demo and persistent development.

- Run `npm run seed` in this folder to insert missing catalog IDs and backfill absent sample descriptions. The command writes to MONGODB_URI, defaulting to the local commerce_dev database. Use a development database.
- Run `npm run dev` for the TypeScript server or `npm run build` followed by `npm start` for compiled JavaScript. Express binds to 127.0.0.1 on PORT, default 4000.
- GET /api/products returns a JSON object with a products array in display order. Fields are id, name, category, pricePaise and imageUrl. Price is an integer count of INR paise. Image paths resolve on the frontend. An empty collection returns an empty array. Unavailable or invalid data returns 503.
- GET /api/products/:id returns one product with its description. Legacy records without a description return null for that field. Malformed IDs return 400, missing products return 404 and database failures return 503.
- Run `npm run verify` for formatting, lint, types, Vitest and compilation. Use `npm run test:unit`, `npm run test:integration` or `npm run test:api` for individual suites. MongoDB tests use isolated processes and unique test databases. No user database is needed.
