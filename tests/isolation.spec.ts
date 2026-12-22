import { expect, test } from 'playwright/test'

test('demo faults stay local and recover without losing saved jobs', async ({ page }) => {
  let documents = 0
  page.on('request', (req) => {
    if (req.resourceType() === 'document') documents++
  })
  await page.goto('/')
  await expect(page).toHaveURL(/\/jobs\/42#isolation$/)
  const widget = page.getByRole('complementary')
  const save = page.getByRole('button', { name: 'Save job', exact: true })
  const saved = page.getByRole('button', { name: 'Saved', exact: true })
  await save.click()
  const count = documents
  for (const name of ['Render error', 'Download error', 'Slow load', 'Timeout']) {
    await widget.getByRole('button', { name }).click()
    if (name === 'Slow load' || name === 'Timeout') {
      await expect(widget.getByRole('status')).toBeVisible()
      await saved.click()
      await save.click()
    }
    if (name !== 'Slow load') {
      await expect(widget.getByRole('alert')).toBeVisible({ timeout: 8000 })
      await widget.getByRole('button', { name: 'Retry recommendations' }).click()
    }
    await expect(widget.getByRole('link', { name: /Product Designer/ })).toBeVisible()
    await expect(saved).toBeVisible()
    expect(documents).toBe(count)
  }
})

for (const mode of ['ssr', 'ssr-timeout']) {
  test('retries the widget after ' + mode, async ({ page }) => {
    const response = await page.goto('/jobs/42?demo=' + mode)
    expect(response?.status()).toBe(200)
    expect(await response?.text()).toContain('Recommendations unavailable')
    await page.getByRole('button', { name: 'Save job' }).click()
    await page.getByRole('button', { name: 'Retry recommendations' }).click()
    await expect(
      page.getByRole('complementary').getByRole('link', { name: /Product Designer/ }),
    ).toBeVisible()
    await expect(page.getByRole('button', { name: 'Saved' })).toBeVisible()
  })
}

test('server exceptions stay local to the failing render or request', async ({ page, request }) => {
  const res = await page.goto('/jobs/42?demo=ssr-render')
  expect(res?.status()).toBe(200)
  expect(await res?.text()).not.toContain('class="recommendations"')
  await expect(
    page.getByRole('complementary').getByRole('link', { name: /Product Designer/ }),
  ).toBeVisible()
  const failed = await request.get('/jobs/42?demo=page-ssr')
  expect(failed.status()).toBe(500)
  expect(await failed.text()).toContain('Couldn’t load this page')
  const next = await request.get('/jobs/42')
  expect(next.status()).toBe(200)
  expect(await next.text()).toContain('class="recommendations"')
})

test('a blocked widget chunk leaves the job functional', async ({ page }) => {
  await page.route('**/assets/RecommendedJobs-*.js', (route) => route.abort())
  await page.goto('/jobs/42')
  const widget = page.getByRole('complementary')
  await expect(widget.getByRole('alert')).toBeVisible()
  await page.getByRole('button', { name: 'Save job' }).click()
  await expect(page.getByRole('button', { name: 'Saved' })).toBeVisible()
  await page.unroute('**/assets/RecommendedJobs-*.js')
  await widget.getByRole('button', { name: 'Reload page' }).click()
  await expect(widget.getByRole('link', { name: /Product Designer/ })).toBeVisible()
})

test('a broken page chunk leaves the header and other routes usable', async ({ page }) => {
  await page.goto('/jobs')
  await page.route('**/assets/_jobId-*.js', (route) =>
    route.fulfill({
      contentType: 'text/javascript',
      body: 'export function component(){throw Error("Injected job page render failure")}',
    }),
  )
  await page.getByRole('link', { name: 'Senior Frontend Engineer' }).click()
  await expect(page.getByRole('alert')).toContainText('Couldn’t load this page')
  await page.getByRole('link', { name: 'Companies' }).click()
  await expect(page.getByRole('heading', { name: 'Companies hiring now' })).toBeVisible()
})
