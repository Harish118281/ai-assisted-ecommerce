import { once } from 'node:events'
import { type Server } from 'node:http'
import mongoose from 'mongoose'
import { startTestMongo } from './mongo.ts'

export async function startCatalog(preview = false) {
  const mongo = await startTestMongo()
  let server: Server | undefined
  async function close() {
    try {
      if (server?.listening) {
        const closed = once(server, 'close')
        server.close()
        await closed
      }
    } finally {
      try {
        await mongoose.disconnect()
      } finally {
        await mongo.stop()
      }
    }
  }
  try {
    const dir = preview ? 'dist' : 'src'
    const extension = preview ? 'js' : 'ts'
    const { createApp }: typeof import('../src/app.ts') = await import(
      `../${dir}/app.${extension}`
    )
    const { seedProducts }: typeof import('../src/seed.ts') = await import(
      `../${dir}/seed.${extension}`
    )
    await mongoose.connect(mongo.getUri('catalog_test'))
    await seedProducts()
    server = createApp().listen(0, '127.0.0.1')
    await once(server, 'listening')
    const address = server.address()
    if (!address || typeof address === 'string')
      throw new Error('API did not bind a TCP port')
    return { origin: 'http://127.0.0.1:' + address.port, close }
  } catch (error) {
    await close()
    throw error
  }
}
