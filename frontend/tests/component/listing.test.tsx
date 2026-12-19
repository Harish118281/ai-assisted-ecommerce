import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import App from '../../src/App'

afterEach(() => vi.unstubAllGlobals())

test('loading ends in a distinct empty state', async () => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue(Response.json({ products: [] })),
  )
  render(<App />)
  expect(screen.getByRole('status')).toHaveTextContent(/loading products/i)
  expect(await screen.findByText('No products yet')).toBeVisible()
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
})

test('recovers from HTTP and malformed payload failures on retry', async () => {
  const fetch = vi
    .fn()
    .mockResolvedValueOnce(new Response(null, { status: 503 }))
    .mockResolvedValueOnce(Response.json({ products: [{}] }))
    .mockResolvedValueOnce(Response.json({ products: [] }))
  vi.stubGlobal('fetch', fetch)
  render(<App />)
  await screen.findByRole('alert')
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
  await screen.findByRole('alert')
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
  expect(await screen.findByText('No products yet')).toBeVisible()
  expect(fetch).toHaveBeenCalledTimes(3)
})
