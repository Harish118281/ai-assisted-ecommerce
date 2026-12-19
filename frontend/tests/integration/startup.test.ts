import { screen } from '@testing-library/dom'
import { expect, test, vi } from 'vitest'
import html from '../../index.html?raw'

test('the HTML entry loads a product and exposes its image, category, INR price and navigation', async () => {
  const shell = new DOMParser().parseFromString(html, 'text/html')
  document.body.replaceChildren(...shell.body.childNodes)
  const product = {
    id: 'wired',
    name: 'Studio Earphones',
    pricePaise: 109900,
    category: 'Audio',
    imageUrl: '/products/wired.webp',
  }
  const fetch = vi.fn(async () => Response.json({ products: [product] }))
  vi.stubGlobal('fetch', fetch)
  try {
    await import('../../src/main.tsx')
    const link = await screen.findByRole('link', { name: 'Studio Earphones' })
    expect(fetch).toHaveBeenCalledTimes(1)
    expect(fetch).toHaveBeenCalledWith(
      '/api/products',
      expect.objectContaining({ signal: expect.anything() }),
    )
    expect(link).toHaveAttribute('href', '/products/wired')
    expect(
      screen.getByRole('img', { name: 'Studio Earphones' }),
    ).toHaveAttribute('src', product.imageUrl)
    expect(screen.getByText('\u20b91,099')).toBeVisible()
    expect(screen.getByRole('article')).toHaveTextContent('Audio')
    expect(screen.getByRole('button', { name: 'Add to Cart' })).toBeDisabled()
  } finally {
    vi.unstubAllGlobals()
  }
})
