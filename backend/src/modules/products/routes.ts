import { Router } from 'express'
import { findProduct, listProducts } from './service.ts'

export const productRoutes = Router()

productRoutes.get('/', async (_request, response) => {
  try {
    response.json({ products: await listProducts() })
  } catch {
    response
      .status(503)
      .json({ error: 'Products are temporarily unavailable.' })
  }
})

productRoutes.get('/:id', async (request, response) => {
  const { id } = request.params
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) {
    response.status(400).json({ error: 'Invalid product ID.' })
    return
  }
  try {
    const product = await findProduct(id)
    if (!product) {
      response.status(404).json({ error: 'Product not found.' })
      return
    }
    response.json({ product })
  } catch {
    response
      .status(503)
      .json({ error: 'Products are temporarily unavailable.' })
  }
})
