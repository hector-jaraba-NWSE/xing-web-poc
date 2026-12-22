import { expect, test } from 'playwright/test'

const title = 'Senior Frontend Engineer'

test('SSR resolves product routes and returns a real 404', async ({ request }) => {
  for (const [path, status, heading] of [
    ['/jobs', 200, 'Find your next job'],
    ['/jobs/42', 200, title],
    ['/companies', 200, 'Companies hiring now'],
    ['/jobs/unknown', 404, 'Job not found'],
  ] as const) {
    const res = await request.get(path)
    expect(res.status()).toBe(status)
    const html = (await res.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '')
    expect(html).toContain('<h1>' + heading + '</h1>')
    expect(html).not.toMatch(/\.artifacts|file:\/\/|__xingModules/)
  }
})

test('saving a job survives client navigation between domains', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (msg) => {
    if (['warning', 'error'].includes(msg.type())) errors.push(msg.text())
  })
  await page.goto('/jobs/42')
  const save = page.getByRole('button', { name: 'Save job' })
  await save.focus()
  await page.keyboard.press('Space')
  await expect(page.getByRole('button', { name: 'Saved' })).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('link', { name: 'Companies' }).click()
  await expect(page.getByRole('listitem').filter({ hasText: title })).toContainText('Saved')
  await page.getByRole('link', { name: title }).click()
  await expect(page.getByRole('button', { name: 'Saved' })).toBeVisible()
  await page.getByRole('link', { name: 'Back to jobs' }).click()
  await expect(page.getByRole('listitem').filter({ hasText: title })).toContainText('Saved')
  await page.reload()
  await expect(page.locator('nav b')).toHaveText('0')
  expect(errors).toEqual([])
})

test('keyboard search, empty state and narrow layouts', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 })
  await page.goto('/jobs')
  await page.getByRole('link', { name: 'Jobs', exact: true }).focus()
  for (const name of ['Companies', 'Isolation demo']) {
    await page.keyboard.press('Tab')
    await expect(page.getByRole('link', { name })).toBeFocused()
  }
  await page.keyboard.press('Tab')
  await expect(page.getByRole('searchbox')).toBeFocused()
  await page.keyboard.type('zzzz')
  await expect(page.getByRole('heading', { name: 'No matching jobs' })).toBeVisible()
  await page.getByRole('button', { name: 'Clear filter' }).click()
  await expect(page.getByRole('listitem')).toHaveCount(3)
  for (const name of ['Product Designer', 'Data Analyst']) {
    await page.getByRole('link', { name, exact: true }).click()
    await expect(page.getByRole('heading', { name })).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    await page.getByRole('link', { name: 'Back to jobs' }).click()
  }
})

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 320, height: 780 } })
  test('renders CSS, images, recommendations and working job links', async ({ page }) => {
    await page.goto('/companies')
    await expect(page.getByRole('list')).toHaveCSS('display', 'grid')
    await expect(page.locator('img[src*="skyline-"]')).toHaveJSProperty('naturalWidth', 300)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    await page.getByRole('link', { name: title }).click()
    await expect(page.getByRole('heading', { name: title })).toBeVisible()
    const recommendation = page
      .getByRole('complementary')
      .getByRole('link', { name: /Product Designer/ })
    await expect(recommendation).toBeVisible()
    await expect(recommendation).toHaveCSS('display', 'flex')
    await recommendation.click()
    await expect(page.getByRole('heading', { name: 'Product Designer' })).toBeVisible()
  })
})
