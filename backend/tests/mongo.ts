import { MongoMemoryServer } from 'mongodb-memory-server-core'

export function startTestMongo() {
  return MongoMemoryServer.create({
    binary: { version: '8.2.11' },
    instance: { launchTimeout: 60_000 },
  })
}
