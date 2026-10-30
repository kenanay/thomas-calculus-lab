import {defineConfig, devices} from '@playwright/test';
import {tmpdir} from 'node:os';
import {join} from 'node:path';

export default defineConfig({
  testDir: './tests/e2e',
  testIgnore: ['**/._*'],
  outputDir: join(tmpdir(), 'calculus-playwright-results'),
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 1,
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:3100',
    trace: 'retain-on-failure'
  },
  projects: [
    {name: 'chromium', use: {...devices['Desktop Chrome']}}
  ],
  webServer: {
    command: 'npm run dev --workspace @calculus/web -- --hostname 127.0.0.1 --port 3100',
    url: 'http://127.0.0.1:3100',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000
  }
});
