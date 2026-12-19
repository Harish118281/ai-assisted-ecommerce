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

it('fills only missing descriptions when upgrading the original catalog', async () => {
  await seedProducts()
  await Product.updateOne({ _id: 'sonic' }, { $unset: { description: 1 } })
  await Product.updateOne(
    { _id: 'stride' },
    { $set: { description: 'My custom description' } },
  )
  await seedProducts()
  expect(await Product.findById('sonic')).toMatchObject({
    description: expect.stringMatching(/headphones/i),
  })
  expect(await Product.findById('stride')).toMatchObject({
    description: 'My custom description',
  })
})
