import { expect, test } from '@playwright/test'

test('renders the StarVault dashboard', async ({ page }) => {
  const consoleErrors: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error') {
      consoleErrors.push(message.text())
    }
  })

  await page.goto('/')

  await expect(
    page.getByRole('heading', { name: /星穹视界/ }),
  ).toBeVisible()
  await expect(page.getByTestId('metric-card').first()).toBeVisible()
  await expect(page.getByTestId('data-hub-chart')).toBeVisible()
  await expect(page.getByText('今日访问量')).toBeVisible()
  expect(consoleErrors).toEqual([])
})
