import { randomUUID } from 'node:crypto'
import type { MongoMemoryServer } from 'mongodb-memory-server-core'
import { startTestMongo } from './mongo.ts'
import mongoose from 'mongoose'
import { afterAll, afterEach, beforeAll, beforeEach } from 'vitest'

export function useTestDatabase() {
  let server: MongoMemoryServer
  let uri: string

  beforeAll(async () => {
    server = await startTestMongo()
  }, 180_000)

  beforeEach(async () => {
    uri = server.getUri(randomUUID())
    await mongoose.connect(uri)
  })

  afterEach(async () => {
    await mongoose.disconnect()
  })

  afterAll(async () => {
    await server?.stop()
  })

  return async function reconnect() {
    await mongoose.disconnect()
    await mongoose.connect(uri)
  }
}
