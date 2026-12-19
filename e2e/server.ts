import { startCatalog } from '../backend/tests/runtime.ts'
import { startServer, testPort } from '../frontend/test-server.ts'

export default function setup() {
  return startStack(testPort)
}

export async function startStack(port: number) {
  const preview = process.env.E2E_PREVIEW === '1'
  const api = await startCatalog(preview)
  try {
    const closeUI = await startServer(api.origin, preview, port)
    return async () => {
      try {
        await closeUI()
      } finally {
        await api.close()
      }
    }
  } catch (error) {
    await api.close()
    throw error
  }
}
