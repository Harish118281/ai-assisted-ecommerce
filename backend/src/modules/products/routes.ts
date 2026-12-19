import { Router } from 'express'
import { listProducts } from './service.ts'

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
