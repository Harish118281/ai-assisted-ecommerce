import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import App from '../../src/App'

test('the documentation links open the Vite and React sites in a new tab', () => {
  render(<App />)

  for (const [name, url] of [
    ['Explore Vite', 'https://vite.dev/'],
    ['Learn more', 'https://react.dev/'],
  ]) {
    const link = screen.getByRole('link', { name })
    expect(link).toHaveAttribute('href', url)
    expect(link).toHaveAttribute('target', '_blank')
  }
})
