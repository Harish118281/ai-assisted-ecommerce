import { once } from 'node:events'
import mongoose from 'mongoose'
import { createApp } from './app.ts'
import { connectDatabase } from './database.ts'

const port = Number(process.env.PORT ?? '4000')
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be an integer between 1 and 65535.')
}

try {
  await connectDatabase()
  const server = createApp().listen(port, '127.0.0.1')
  await once(server, 'listening')
  console.info(`Product API listening at http://127.0.0.1:${port}`)

  function shutdown() {
    server.close(async () => {
      await mongoose.disconnect()
    })
  }

  process.once('SIGINT', shutdown)
  process.once('SIGTERM', shutdown)
} catch {
  console.error('Could not start the product API. Check MongoDB and PORT.')
  process.exitCode = 1
  await mongoose.disconnect()
}
