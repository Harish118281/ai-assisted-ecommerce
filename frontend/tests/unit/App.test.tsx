import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import App from '../../src/App'

test('the counter starts at zero and increases once per click', () => {
  render(<App />)
  const counter = screen.getByRole('button', { name: 'Count is 0' })

  fireEvent.click(counter)
  expect(counter).toHaveAccessibleName('Count is 1')
  fireEvent.click(counter)
  expect(counter).toHaveAccessibleName('Count is 2')
})
