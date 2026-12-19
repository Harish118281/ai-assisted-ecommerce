import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    allowOnly: false,
    fileParallelism: false,
    environment: 'node',
    include: ['tests/**/*.{test,spec}.{ts,js,mts,mjs,cts,cjs}'],
  },
})
