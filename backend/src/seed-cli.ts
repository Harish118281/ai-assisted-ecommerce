import mongoose from 'mongoose'
import { connectDatabase } from './database.ts'
import { seedProducts } from './seed.ts'

try {
  await connectDatabase()
  await seedProducts()
  console.info('Product catalog seeded.')
} catch {
  console.error('Could not seed products. Check MongoDB and the catalog.')
  process.exitCode = 1
} finally {
  await mongoose.disconnect()
}
