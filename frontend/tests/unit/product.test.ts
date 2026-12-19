import { expect, test } from 'vitest'
import {
  formatPrice,
  parseProducts,
} from '../../src/features/products/products'

test('formats integer paise using Indian grouping and keeps sub-rupee prices', () => {
  expect(formatPrice(12345600)).toBe('\u20b91,23,456')
  expect(formatPrice(19950)).toBe('\u20b9199.50')
})

test('rejects broken product records rather than showing misleading prices or images', () => {
  const item = {
    id: 'sample',
    name: 'Model',
    category: 'Tech',
    imageUrl: '/products/model.webp',
    pricePaise: 100,
  }
  expect(parseProducts({ products: [item] })).toEqual([item])
  for (const bad of [
    { pricePaise: -1 },
    { pricePaise: 1.4 },
    { pricePaise: '100' },
    { id: '../' },
    { imageUrl: '//host/path' },
    { category: ' ' },
  ]) {
    expect(() => parseProducts({ products: [{ ...item, ...bad }] })).toThrow()
  }
  expect(() => parseProducts({ products: [item, item] })).toThrow()
  expect(() => parseProducts({})).toThrow()
})
