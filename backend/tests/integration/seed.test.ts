import { expect, it } from 'vitest'
import { catalog } from '../../src/catalog.ts'
import { Product } from '../../src/modules/products/model.ts'
import { seedProducts } from '../../src/seed.ts'
import { useTestDatabase } from '../database.ts'

const reconnect = useTestDatabase()

it('persists the catalog across reconnects without overwriting existing products', async () => {
  const [first] = catalog
  await seedProducts()
  await Product.updateOne({ _id: first.id }, { $set: { name: 'Edited name' } })
  await reconnect()
  expect(await Product.countDocuments()).toBe(catalog.length)
  await seedProducts()
  expect(await Product.countDocuments()).toBe(catalog.length)
  expect(await Product.findById(first.id)).toMatchObject({
    name: 'Edited name',
  })
})
