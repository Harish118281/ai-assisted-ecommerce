export type Product = {
  id: string
  name: string
  pricePaise: number
  category: string
  imageUrl: string
}
function isProduct(item: unknown): item is Product {
  if (!item || typeof item !== 'object') return false
  const p = item as Record<string, unknown>
  return (
    typeof p.id === 'string' &&
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.id) &&
    typeof p.name === 'string' &&
    !!p.name.trim() &&
    typeof p.category === 'string' &&
    !!p.category.trim() &&
    typeof p.pricePaise === 'number' &&
    Number.isSafeInteger(p.pricePaise) &&
    p.pricePaise >= 0 &&
    typeof p.imageUrl === 'string' &&
    /^\/products\/[a-z0-9_-]+\.webp$/.test(p.imageUrl)
  )
}

export function parseProducts(data: unknown): Product[] {
  const products: unknown =
    data && typeof data === 'object' && 'products' in data
      ? data.products
      : null
  if (
    !Array.isArray(products) ||
    !products.every(isProduct) ||
    new Set(products.map((p) => p.id)).size !== products.length
  )
    throw new Error('Invalid catalog')
  return products
}

export async function getProducts(signal: AbortSignal) {
  const response = await fetch('/api/products', { signal })
  if (!response.ok) throw new Error('Catalog unavailable')
  return parseProducts(await response.json())
}

const whole = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})
const fractional = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
})
export function formatPrice(paise: number) {
  return (paise % 100 ? fractional : whole).format(paise / 100)
}

export type ProductDetails = Product & { description: string | null }

export async function getProduct(
  id: string,
  signal: AbortSignal,
): Promise<ProductDetails | null> {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) return null
  const response = await fetch('/api/products/' + id, { signal })
  if (response.status === 404 || response.status === 400) return null
  if (!response.ok) throw Error('Product unavailable')
  const data: unknown = await response.json()
  const product =
    data && typeof data === 'object' && 'product' in data ? data.product : null
  if (!isProduct(product) || product.id !== id || !('description' in product))
    throw Error('Invalid product')
  const { description } = product
  if (
    description !== null &&
    (typeof description !== 'string' || !description.trim())
  )
    throw Error('Invalid description')
  return { ...product, description }
}
