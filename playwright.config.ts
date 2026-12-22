import { defineConfig } from 'playwright/test'

const baseURL = 'http://127.0.0.1:3100'

export default defineConfig({
  testDir: 'tests',
  workers: 2,
  use: {
    baseURL,
    channel: process.env.CHROME_CHANNEL || 'chrome',
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'node .output/server/index.mjs',
    cwd: 'apps/web',
    env: { HOST: '127.0.0.1', PORT: '3100' },
    url: baseURL + '/jobs',
  },
})
