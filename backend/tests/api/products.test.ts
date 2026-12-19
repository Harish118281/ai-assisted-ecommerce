import mongoose from 'mongoose'
import request from 'supertest'
import { it } from 'vitest'
import { createApp } from '../../src/app.ts'
import { catalog } from '../../src/catalog.ts'
import { Product } from '../../src/modules/products/model.ts'
import { seedProducts } from '../../src/seed.ts'
import { useTestDatabase } from '../database.ts'

useTestDatabase()
const app = createApp()

it('returns an empty list for an empty database', async () => {
  await request(app).get('/api/products').expect(200, { products: [] })
})

it('returns only public fields of the seeded products in display order', async () => {
  await seedProducts()
  const products = [...catalog]
    .sort((a, b) => a.position - b.position)
    .map(({ id, name, category, pricePaise, imageUrl }) => ({
      id,
      name,
      category,
      pricePaise,
      imageUrl,
    }))
  await request(app).get('/api/products').expect(200, { products })
})

it('sorts stored products numerically even when inserted out of order', async () => {
  const lamp = {
    id: 'lamp',
    name: 'Lamp',
    category: 'Home',
    pricePaise: 19999,
    imageUrl: '/products/lamp.webp',
  }
  const vase = {
    id: 'vase',
    name: 'Vase',
    category: 'Home',
    pricePaise: 0,
    imageUrl: '/products/vase.webp',
  }
  await Product.create([
    { ...lamp, _id: lamp.id, position: 10 },
    { ...vase, _id: vase.id, position: 2 },
  ])
  await request(app)
    .get('/api/products')
    .expect(200, { products: [vase, lamp] })
})

const unavailable = { error: 'Products are temporarily unavailable.' }

it.each([{ pricePaise: -1 }, { name: '   ' }])(
  'rejects malformed stored data %j without exposing it',
  async (fields) => {
    await seedProducts()
    await Product.collection.updateOne({}, { $set: fields })
    await request(app).get('/api/products').expect(503, unavailable)
  },
)

it('reports a disconnected database without leaking connection details', async () => {
  await mongoose.disconnect()
  await request(app).get('/api/products').expect(503, unavailable)
})

it('looks up one product with its stored description and excludes internal fields', async () => {
  await seedProducts()
  await Product.updateOne(
    { _id: 'sonic' },
    { $set: { description: 'Edited studio headphones.' } },
  )
  await request(app)
    .get('/api/products/sonic')
    .expect(200, {
      product: {
        id: 'sonic',
        name: 'Sonic Air Headphones',
        pricePaise: 349900,
        category: 'Audio',
        imageUrl: '/products/sonic.webp',
        description: 'Edited studio headphones.',
      },
    })
})
it('distinguishes invalid IDs, unknown products and service failure', async () => {
  await request(app)
    .get('/api/products/bad!')
    .expect(400, { error: 'Invalid product ID.' })
  await request(app)
    .get('/api/products/not-found')
    .expect(404, { error: 'Product not found.' })
  await mongoose.disconnect()
  await request(app).get('/api/products/sonic').expect(503, unavailable)
})
