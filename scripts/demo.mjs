import { startStack } from '../e2e/server.ts'
const port = 4175
const stop = await startStack(port)
console.log(
  `Orbit demo running at http://127.0.0.1:${port} with disposable sample data.`,
)
process.once('SIGINT', stop)
process.once('SIGTERM', stop)
