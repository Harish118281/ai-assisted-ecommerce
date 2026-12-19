import { expect, it } from 'vitest'
import { Product } from '../../src/modules/products/model.ts'

const valid = {
  _id: 'desk-lamp',
  name: 'Desk lamp',
  category: 'Home',
  pricePaise: 0,
  imageUrl: '/products/desk-lamp.webp',
  position: 1,
}

it('accepts a free product', async () => {
  await new Product(valid).validate()
})

it.each([
  { _id: 'Bad ID' },
  { name: '   ' },
  { category: '' },
  { pricePaise: -1 },
  { pricePaise: 4.5 },
  { pricePaise: '9999' },
  { pricePaise: Number.MAX_SAFE_INTEGER + 1 },
  { imageUrl: '/products/../private.webp' },
  { imageUrl: 'https://example.org/lamp.webp' },
  { position: 0 },
  { position: 1.5 },
])('rejects invalid product fields %j', async (fields) => {
  await expect(
    new Product({ ...valid, ...fields }).validate(),
  ).rejects.toMatchObject({
    name: 'ValidationError',
  })
})
