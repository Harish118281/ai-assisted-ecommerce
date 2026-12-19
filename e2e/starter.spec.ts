import { expect, test } from './test.ts'

test('the starter page fits the screen and responds to input', async ({
  page,
  isMobile,
}) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Get started' })).toBeVisible()
  const counter = page.getByRole('button', { name: 'Count is 0' })
  await expect(counter).toBeInViewport()
  if (isMobile) await counter.tap()
  else await counter.click()
  await expect(page.getByRole('button', { name: 'Count is 1' })).toBeVisible()

  const width = await page.locator('html').evaluate((root) => root.scrollWidth)
  expect(width).toBeLessThanOrEqual(page.viewportSize()!.width)
})
