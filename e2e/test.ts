import { expect, test as base } from '@playwright/test'

export const test = base.extend({
  page: async ({ page }, use) => {
    const errors: string[] = []
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(`Console: ${message.text()}`)
    })
    page.on('pageerror', (error) => errors.push(`Page: ${error.message}`))
    page.on('requestfailed', (request) => {
      errors.push(
        `${request.failure()?.errorText} ${request.method()} ${request.url()}`,
      )
    })
    page.on('response', (response) => {
      if (response.status() >= 400) {
        errors.push(`HTTP ${response.status()} ${response.url()}`)
      }
    })

    await use(page)
    expect(errors, 'Browser and network errors').toEqual([])
  },
})

export { expect }
