const options = { host: '127.0.0.1', port: 4175, strictPort: true }
export const baseURL = `http://${options.host}:${options.port}`

export default async function startServer() {
  const { createServer, preview } = await import('vite')
  const root = import.meta.dirname
  if (process.env.E2E_PREVIEW === '1') {
    const server = await preview({ root, preview: options })
    return () => server.close()
  }
  const server = await createServer({ root, server: options })
  await server.listen()
  return () => server.close()
}
