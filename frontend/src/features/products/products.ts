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
