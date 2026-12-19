import { defineConfig } from '@playwright/test'

import { baseURL } from './frontend/test-server.ts'

export default defineConfig({
  testDir: './e2e',
  forbidOnly: true,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL,
    browserName: 'chromium',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  workers: 2,
  projects: [
    {
      name: 'tablet',
      use: { viewport: { width: 820, height: 1080 }, hasTouch: true },
    },
    { name: 'desktop', use: { viewport: { width: 1280, height: 800 } } },
    {
      name: 'mobile',
      use: {
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
      },
    },
  ],
  globalSetup: './e2e/server.ts',
})
