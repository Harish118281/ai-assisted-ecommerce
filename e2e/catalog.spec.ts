import { expect, test } from './test.ts'

test('browse the seeded MongoDB catalog and return from product details', async ({
  page,
  request,
}, info) => {
  const response = await request.get('/api/products')
  expect(response.status()).toBe(200)
  const { products } = await response.json()
  expect(products).toHaveLength(18)
  expect(products[0]).toMatchObject({
    name: 'Sonic Air Headphones',
    pricePaise: 349900,
    category: 'Audio',
  })
  await page.goto('/')
  await expect(
    page.getByRole('heading', { name: 'All products' }),
  ).toBeVisible()
  const cards = page.getByRole('article')
  await expect(cards).toHaveCount(products.length)
  const first = cards.first()
  await expect(first).toContainText('Audio')
  await expect(first).toContainText('₹3,499')
  await expect(first.getByRole('button', { name: 'Add to Cart' })).toBeEnabled()
  await expect
    .poll(() =>
      cards
        .locator('img')
        .evaluateAll(
          (imgs) =>
            imgs.filter(
              (img) => 'naturalWidth' in img && Number(img.naturalWidth) > 0,
            ).length,
        ),
    )
    .toBe(products.length)
  const columns = await cards.evaluateAll(
    (items) =>
      new Set(items.map((item) => item.getBoundingClientRect().left)).size,
  )
  expect(columns).toBe(
    ({ desktop: 5, tablet: 3, mobile: 2 } as Record<string, number>)[
      info.project.name
    ],
  )
  expect(
    await page.locator('html').evaluate((el) => el.scrollWidth),
  ).toBeLessThanOrEqual(page.viewportSize()!.width)
  await page.screenshot({
    path: 'test-results/' + info.project.name + '-home.png',
    fullPage: true,
  })
  await page.getByRole('link', { name: 'Shop now' }).click()
  await expect(first).toBeInViewport()
  await page.getByRole('button', { name: 'List view' }).click()
  await expect(page.getByRole('button', { name: 'List view' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  expect(
    await cards.evaluateAll(
      (items) =>
        new Set(items.map((item) => item.getBoundingClientRect().left)).size,
    ),
  ).toBe(1)
  await page.getByRole('button', { name: 'Grid view' }).click()
  await expect(page.getByRole('button', { name: 'Grid view' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await page.getByRole('link', { name: 'Beauty', exact: true }).click()
  await expect(page.locator('#item-dewy')).toBeInViewport()
  await expect(cards).toHaveCount(18)
  const item = page.getByRole('link', { name: 'Dew Daily Moisturiser' })
  if (info.project.name === 'mobile') await item.tap()
  else await item.click()
  await expect(page).toHaveURL(/\/products\/dewy$/)
  await expect(
    page.getByRole('heading', { name: 'Dew Daily Moisturiser' }),
  ).toBeVisible()
  await expect(page.getByRole('article')).toContainText('₹499')
  await page.screenshot({
    path: 'test-results/' + info.project.name + '-details-dewy.png',
  })
  await page.getByRole('link', { name: 'Back to products' }).click()
  await expect(page.locator('#item-dewy')).toBeInViewport()
  await page
    .locator('#item-dewy')
    .getByRole('button', { name: 'Add to Cart' })
    .click()
  await page.getByRole('button', { name: 'Cart, 1 item' }).click()
  await expect(page.getByText('1 item saved on this device.')).toBeVisible()
})

test('shows loading and an empty catalog without fake listings', async ({
  page,
}, info) => {
  let release!: () => void
  const ready = new Promise<void>((resolve) => {
    release = resolve
  })
  await page.route('**/api/products', async (route) => {
    await ready
    await route.fulfill({ json: { products: [] } })
  })
  await page.goto('/')
  try {
    await expect(page.getByRole('status')).toContainText('Loading products')
    await page.screenshot({
      path: 'test-results/' + info.project.name + '-loading.png',
    })
  } finally {
    release()
  }
  await expect(page.getByText('No products yet')).toBeVisible()
  await expect(page.getByRole('article')).toHaveCount(0)
  await page.screenshot({
    path: 'test-results/' + info.project.name + '-empty.png',
  })
})

test('a malformed catalog offers retry and recovers with real products', async ({
  page,
}, info) => {
  await page.route('**/api/products', (route) =>
    route.fulfill({ json: { products: [{}] } }),
  )
  await page.goto('/')
  await expect(page.getByRole('alert')).toContainText('Couldn’t load products')
  await page.screenshot({
    path: 'test-results/' + info.project.name + '-error.png',
  })
  await page.unroute('**/api/products')
  await page.getByRole('button', { name: 'Try again' }).click()
  await expect(page.getByRole('article')).toHaveCount(18)
  await expect(page.getByRole('alert')).toHaveCount(0)
})

test('opens a direct product link, handles bad IDs and returns to the catalog', async ({
  page,
  request,
}, info) => {
  const response = await request.get('/api/products/sonic')
  expect(response.status()).toBe(200)
  const { product } = await response.json()
  expect(product.description).toMatch(/headphones/i)
  expect((await request.get('/api/products/unknown')).status()).toBe(404)
  const paths: string[] = []
  page.on('request', (r) => {
    if (r.url().includes('/api/')) paths.push(new URL(r.url()).pathname)
  })
  await page.goto('/products/sonic')
  await expect(
    page.getByText(product.description, { exact: true }),
  ).toBeVisible()
  await expect(page.getByRole('img', { name: product.name })).toHaveJSProperty(
    'complete',
    true,
  )
  await expect(page.getByRole('article')).toContainText('₹3,499')
  const add = page.getByRole('button', { name: 'Add to Cart' })
  await expect(add).toBeEnabled()
  await add.click()
  await expect(page.getByRole('button', { name: 'Cart, 1 item' })).toBeVisible()
  await add.click()
  await expect(
    page.getByRole('button', { name: 'Cart, 2 items' }),
  ).toBeVisible()
  await page.reload()
  await expect(
    page.getByRole('button', { name: 'Cart, 2 items' }),
  ).toBeVisible()
  await expect(page.getByText('2 in cart')).toBeVisible()
  expect(
    await page.locator('html').evaluate((el) => el.scrollWidth),
  ).toBeLessThanOrEqual(page.viewportSize()!.width)
  await page.screenshot({
    path: 'test-results/' + info.project.name + '-details.png',
    fullPage: true,
  })
  await page.goto('/products/bad!')
  await expect(
    page.getByRole('heading', { name: 'Product unavailable' }),
  ).toBeVisible()
  expect(paths).toEqual(['/api/products/sonic', '/api/products/sonic'])
  await page.getByRole('link', { name: 'Back to products' }).click()
  await expect(page.getByRole('article')).toHaveCount(18)
})
