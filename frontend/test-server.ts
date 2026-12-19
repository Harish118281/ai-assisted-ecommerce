export const testPort = 4176
const host = '127.0.0.1'
export const baseURL = `http://${host}:${testPort}`

export async function startServer(
  origin: string,
  production: boolean,
  port: number,
) {
  const { createServer, preview } = await import('vite')
  const root = import.meta.dirname
  const settings = { host, port, strictPort: true, proxy: { '/api': origin } }
  if (production) {
    const server = await preview({ root, preview: settings })
    return () => server.close()
  }
  const server = await createServer({ root, server: settings })
  try {
    await server.listen()
  } catch (error) {
    await server.close()
    throw error
  }
  return () => server.close()
}
