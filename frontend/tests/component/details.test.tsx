import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, afterEach, expect, test, vi } from 'vitest'
import App from '../../src/App'

beforeEach(() => {
  const data = new Map<string, string>()
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
  })
})
afterEach(() => {
  vi.restoreAllMocks()
  history.replaceState(null, '', '/')
  vi.unstubAllGlobals()
})
const item = {
  id: 'lamp',
  name: 'Table lamp',
  imageUrl: '/products/lamp.webp',
  category: 'Home',
  pricePaise: 144900,
  description: 'A curved lamp for your desk.',
}
test('loads a single product and retries when data belongs to a different item', async () => {
  history.replaceState(null, '', '/products/lamp')
  const fetch = vi
    .fn()
    .mockResolvedValueOnce(Response.json({ product: { ...item, id: 'other' } }))
    .mockResolvedValueOnce(Response.json({ product: item }))
  vi.stubGlobal('fetch', fetch)
  render(<App />)
  expect(screen.getByRole('status')).toHaveTextContent('Loading product')
  await screen.findByRole('alert')
  expect(screen.queryByText(item.description)).not.toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
  expect(await screen.findByText(item.description)).toBeVisible()
  expect(fetch).toHaveBeenCalledWith('/api/products/lamp', expect.anything())
  expect(fetch).toHaveBeenCalledTimes(2)
  expect(
    screen.getByRole('link', { name: 'Back to products' }),
  ).toHaveAttribute('href', '/#item-lamp')
})
test('a missing product offers a way back to the catalog', async () => {
  history.replaceState(null, '', '/products/missing')
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue(new Response(null, { status: 404 })),
  )
  render(<App />)
  expect(
    await screen.findByRole('heading', { name: 'Product unavailable' }),
  ).toBeVisible()
  expect(
    screen.getByRole('link', { name: 'Back to products' }),
  ).toHaveAttribute('href', '/#products')
  expect(
    screen.queryByRole('button', { name: 'Add to Cart' }),
  ).not.toBeInTheDocument()
})

test('adds the selected product twice to one saved row', async () => {
  history.replaceState(null, '', '/products/lamp')
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue(Response.json({ product: item })),
  )
  render(<App />)
  const add = await screen.findByRole('button', { name: 'Add to Cart' })
  fireEvent.click(add)
  fireEvent.click(add)
  expect(JSON.parse(localStorage.getItem('orbit.cart')!)).toEqual([
    { id: 'lamp', quantity: 2 },
  ])
  expect(screen.getByRole('button', { name: 'Cart, 2 items' })).toBeVisible()
})
test('reports a storage failure without claiming a successful add', async () => {
  history.replaceState(null, '', '/products/lamp')
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue(Response.json({ product: item })),
  )
  vi.spyOn(localStorage, 'setItem').mockImplementation(() => {
    throw Error('storage full')
  })
  render(<App />)
  fireEvent.click(await screen.findByRole('button', { name: 'Add to Cart' }))
  expect(screen.getByRole('alert')).toHaveTextContent('Could not save')
  expect(screen.getByRole('button', { name: 'Cart, 0 items' })).toBeVisible()
})
