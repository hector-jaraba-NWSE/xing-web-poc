import { expect, test } from 'playwright/test'

test('a Jobs visit skips other domains until navigation and reuses the loaded widget', async ({
  page,
}) => {
  const requests: string[] = []
  page.on('request', (req) => requests.push(new URL(req.url()).pathname))
  const widget = () =>
    requests.filter((path) => path.includes('/RecommendedJobs-') && path.endsWith('.js'))
  const skyline = () => requests.filter((path) => path.includes('/skyline-'))
  await page.goto('/jobs', { waitUntil: 'networkidle' })
  expect(widget()).toHaveLength(0)
  expect(skyline()).toHaveLength(0)
  await page.getByRole('link', { name: 'Senior Frontend Engineer' }).click()
  await expect(
    page.getByRole('complementary').getByRole('link', { name: /Product Designer/ }),
  ).toBeVisible()
  expect(widget()).toHaveLength(1)
  expect(skyline()).toHaveLength(0)
  await page.getByRole('link', { name: 'Companies' }).click()
  await expect(page.locator('img[src*="skyline-"]')).toHaveJSProperty('naturalWidth', 300)
  expect(skyline()).toHaveLength(1)
  await page.getByRole('link', { name: 'Isolation demo' }).click()
  await expect(
    page.getByRole('complementary').getByRole('link', { name: /Product Designer/ }),
  ).toBeVisible()
  expect(widget()).toHaveLength(1)
  expect(requests.some((url) => /^\/(features|manifests)\//.test(url))).toBe(false)
})
