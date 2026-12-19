# MVP feature map

Only FR-01 is authorized. Approval is pending for all subsequent features. Steps under unstarted features describe future acceptance tests. Use disposable databases for verification.

## FR-01 Home and product listing

**PARTIALLY IMPLEMENTED**. Local regression PASS. The verification run covered formatting, ESLint, types, architecture, 5 frontend tests, 19 backend tests, both production builds and 9 production browser cases. The same 9 browser cases also passed on development servers. Hosted GitHub Actions is PENDING.

| Acceptance criterion                                                                        | Result              |
| ------------------------------------------------------------------------------------------- | ------------------- |
| Retrieve products from MongoDB and display decoded images, names, categories and INR prices | PASS                |
| Switch between a responsive grid and list on desktop, tablet and mobile                     | PASS                |
| Show loading, an empty result, an error and recovery after retry                            | PASS                |
| Open the selected product preview and return to its card                                    | PASS                |
| Display Add to Cart with a visible availability notice                                      | PASS                |
| Add items to the cart                                                                       | PENDING until FR-04 |
| Full product details, including descriptions                                                | PENDING until FR-02 |

- FR-09 supplies the product storage prerequisite. Orbit branding, generated images and the 18 sample products are provisional. No search, filtering or cart mutation is active.
- Frontend files include frontend/src/App.tsx, App.css, index.css and features/products/{Listing.tsx,Icon.tsx,products.ts}. Assets live in frontend/public.
- Backend files include backend/src/{server,app,database,catalog,seed,seed-cli}.ts and modules/products/{routes,service,model}.ts. `GET /api/products` reads the MongoDB `products` collection in position and ID order.
- Run `npm run demo`. Open /, use Shop now, switch layouts, jump to Beauty, open a product at /products/:id and return. Open Cart to check availability. Run `npm run verify` separately on port 4176.
- Frontend coverage lives in frontend/tests/{unit/product.test.ts,component/listing.test.tsx,integration/startup.test.ts}. Backend coverage lives in backend/tests/{unit/product.test.ts,integration/seed.test.ts,api/products.test.ts}.
- Root e2e/catalog.spec.ts checks the real listing and preview, delays an empty response and injects malformed data before retrying against the real API. Review test-results/{desktop,tablet,mobile}-{home,preview,loading,empty,error}.png and playwright-report/index.html. The release gate includes console, page, request and HTTP failures.

## FR-02 Product details

- **NOT STARTED**. Verification PENDING. No dedicated frontend or backend files, endpoint or automated tests yet. Use stored products. The preview in frontend/src/features/products/Listing.tsx is the FR-01 handoff only.
- Depends on FR-01, FR-09 products and FR-04.
- Open a listing item, view its image, name, description and price, then add it to the cart. Handle invalid IDs.
- To verify, open valid and invalid URLs, verify full product fields and cart change. The listing preview does not supply full details.

## FR-03 Search and category filtering

- **NOT STARTED**. Verification PENDING. No dedicated frontend or backend files, endpoint or automated tests yet. Use the product catalog. No filter index or separate database object exists.
- Depends on FR-01 and FR-09 products.
- Enter a keyword, choose a category, combine them, then clear both. Show a message for no matches.
- To verify, check each filter alone, together and after reset. Category jumps do not filter.

## FR-04 Shopping cart

- **NOT STARTED**. Verification PENDING. No dedicated frontend or backend files, endpoint or automated tests yet. Use product IDs. Cart storage and refresh behavior remain undecided.
- Depends on product identifiers from FR-01 and FR-09.
- Add, increment, decrement and remove items. Keep quantities at least one and combine duplicate rows. Show item count and empty state.
- To verify, add twice, inspect row count and quantities, decrement at one, remove and inspect empty cart. Refresh persistence remains proposed.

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
