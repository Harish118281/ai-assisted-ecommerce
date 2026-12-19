import { screen } from '@testing-library/dom'
import { expect, test } from 'vitest'
import html from '../../index.html?raw'

test('the React entry point mounts the starter page in the HTML shell', async () => {
  const shell = new DOMParser().parseFromString(html, 'text/html')
  document.body.replaceChildren(...shell.body.childNodes)
  await import('../../src/main.tsx')

  expect(
    await screen.findByRole('heading', { name: 'Get started' }),
  ).toBeVisible()
  expect(screen.getByRole('link', { name: 'Explore Vite' })).toHaveAttribute(
    'href',
    'https://vite.dev/',
  )
})
