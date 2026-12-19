import express from 'express'
import { productRoutes } from './modules/products/routes.ts'

export function createApp() {
  const app = express()
  app.use('/api/products', productRoutes)
  return app
}
