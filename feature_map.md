# MVP feature map

FR-01 and FR-02 are authorized, including the minimum cart support for adding products. Remaining feature work awaits approval. Steps under unstarted features describe future acceptance tests. Use disposable databases for verification.

## FR-01 Home and product listing

**VERIFIED**. The FR-02 regression covered the two previously deferred interactions. The original FR-01 run covered formatting, ESLint, types, architecture, 5 frontend tests, 19 backend tests, both production builds and 9 production browser cases. The same 9 browser cases also passed on development servers. Hosted GitHub Actions [passed for e71189e](https://github.com/Harish118281/ai-assisted-ecommerce/actions/runs/50455162143).

| Acceptance criterion                                                                        | Result        |
| ------------------------------------------------------------------------------------------- | ------------- |
| Retrieve products from MongoDB and display decoded images, names, categories and INR prices | PASS          |
| Switch between a responsive grid and list on desktop, tablet and mobile                     | PASS          |
| Show loading, an empty result, an error and recovery after retry                            | PASS          |
| Open the selected product details page and return to its card                               | PASS          |
| Display Add to Cart with a saved quantity                                                   | PASS          |
| Add items to the cart                                                                       | PASS in FR-02 |
| Full product details, including descriptions                                                | PASS in FR-02 |

- FR-09 supplies the product storage prerequisite. Orbit branding, generated images and the 18 sample products are provisional. Category jumps leave the full list visible.
- Frontend files include frontend/src/App.tsx, App.css, index.css and features/products/{Listing.tsx,Icon.tsx,products.ts}. Assets live in frontend/public.
- Backend files include backend/src/{server,app,database,catalog,seed,seed-cli}.ts and modules/products/{routes,service,model}.ts. `GET /api/products` reads the MongoDB `products` collection in position and ID order.
- Run `npm run demo`. Open /, use Shop now, switch layouts, jump to Beauty, open a product at /products/:id and return. Add an item and check the saved count. Run `npm run verify` separately on port 4176.
- Frontend coverage lives in frontend/tests/{unit/product.test.ts,component/listing.test.tsx,integration/startup.test.ts}. Backend coverage lives in backend/tests/{unit/product.test.ts,integration/seed.test.ts,api/products.test.ts}.
- Root e2e/catalog.spec.ts checks the real listing and details, delays an empty response and injects malformed data before retrying against the real API. Review test-results/{desktop,tablet,mobile}-{home,details,details-dewy,loading,empty,error}.png and playwright-report/index.html. The release gate includes console, page, request and HTTP failures.

## FR-02 Product details

**VERIFIED**. Local acceptance and regression PASS. The full run covered 9 frontend tests, 22 backend tests, 12 Chromium cases, both builds, formatting, lint, types and import boundaries. Hosted checks are tracked separately on the [Actions page](https://github.com/Harish118281/ai-assisted-ecommerce/actions).

- Open /products/:id directly or from the FR-01 listing. Display the stored image, name, category, INR price and description. Offer a return link for invalid or unknown IDs. Allow retry after service or payload failures.
- Add the selected product and show the saved count. Repeated additions increase the quantity in one saved row. Display a storage error if the browser cannot save.
- Frontend files include frontend/src/App.tsx, App.css, features/products/{Listing.tsx,products.ts} and features/cart/useCart.ts.
- Backend files include backend/src/modules/products/{model,service,routes}.ts, catalog.ts and seed.ts. GET /api/products/:id uses the FR-09 products collection. Re-run the seed command for older samples. Existing descriptions survive reseeding.
- Tests cover detail states and cart writes in frontend/tests/component/details.test.tsx, API status codes in backend/tests/api/products.test.ts and upgrades in backend/tests/integration/seed.test.ts. The root e2e/catalog.spec.ts tests direct URLs, reload and invalid IDs at three viewport sizes.
- Run npm run demo. Open /products/sonic, add twice, refresh, check the quantity and return to the same card. Check /products/bad! and /products/missing. The browser saves only IDs and quantities. Full cart management awaits FR-04.

## FR-03 Search and category filtering

- **NOT STARTED**. Verification PENDING. No dedicated frontend or backend files, endpoint or automated tests yet. Use the product catalog. No filter index or separate database object exists.
- Depends on FR-01 and FR-09 products.
- Enter a keyword, choose a category, combine them, then clear both. Show a message for no matches.
- To verify, check each filter alone, together and after reset. Category jumps do not filter.

## FR-04 Shopping cart

- **PARTIALLY IMPLEMENTED**. Full verification PENDING. The FR-02 prerequisite stores product IDs and quantities in localStorage using frontend/src/features/cart/useCart.ts. PASS in FR-02 for coverage. No dedicated backend, endpoint or collection. Removal and quantity controls await approval.
- Depends on product identifiers from FR-01 and FR-09.
- Add, increment, decrement and remove items. Keep quantities at least one and combine duplicate rows. Show item count and empty state.
- To verify, add twice, inspect row count and quantities, decrement at one, remove and inspect empty cart. Refresh persistence is local to the browser origin.

## FR-05 Price calculation

- **NOT STARTED**. Verification PENDING. No dedicated frontend or backend files, endpoint or automated tests yet. Use current product prices and save final prices with orders under FR-07.
- Depends on FR-04, FR-09 product prices and FR-07 at submission.
- Display line subtotals and cart total, update after quantity changes and reject invalid quantities. Recalculate from trusted prices during order creation.
- To verify, vary quantities and compare totals, submit changed prices and invalid quantities.

## FR-06 Checkout

- **NOT STARTED**. Verification PENDING. No dedicated frontend or backend files, endpoint or automated tests yet. No checkout storage has been defined.
- Depends on FR-04 and FR-05. No persistent checkout data required yet.
- From a nonempty cart review the summary, provide customer and delivery data, see validation messages and simulate payment. Block empty checkout.
- Proposed fields include required full name, address, city and state, valid email, ten-digit phone and six-digit PIN code.
- To verify, try empty checkout, invalid and valid fields, then simulated payment.

## FR-07 Mock order creation

- **NOT STARTED**. Verification PENDING. No dedicated frontend or backend files, endpoint or automated tests yet. Needs products and future order storage. No order collection exists.
- Depends on FR-04, FR-05, FR-06 and FR-09 products and orders.
- Submit checkout once. Validate customer input and product existence on the server, obtain current prices, calculate total, assign unique ID, save the order and clear the cart on success. Prevent duplicates.
- To verify, exercise invalid products and checkout, forged amounts, double submission and successful persistence.

## FR-08 Order confirmation

- **NOT STARTED**. Verification PENDING. No dedicated frontend or backend files, endpoint or automated tests yet. Needs stored order items, totals and delivery data.
- Depends on FR-07, FR-09 orders and FR-01.
- After success show order ID, items, quantities, total and delivery information. Continue Shopping returns to home.
- To verify, compare confirmation to the saved order and return to listing.

## FR-09 Database persistence

**PARTIALLY IMPLEMENTED**. Product storage and retrieval PASS locally. Order persistence and historical prices are PENDING.

- Persist products and orders across restarts, expose them through APIs and retain the original order prices when product prices change. Depends on MongoDB and the future FR-07 order contract.
- The FR-01 frontend consumes `GET /api/products`. The product model, listing service, database connection and seed files are listed under FR-01. Only the `products` collection is implemented. No orders API or order storage exists.
- The FR-01 database integration and API tests cover repeated seeding, edited records, reconnection, ordering, invalid data and database unavailability.
- In an isolated development database, seed twice, load the home page, restart Express with the same database and compare product IDs, prices and count. After FR-07, create an order, change the product price, restart and verify the original order total.
