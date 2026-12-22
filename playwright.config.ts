import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
  testDir: 'tests',
  testMatch: /(visual|a11y|gestures|hostile-host|overflow|layout)\.spec\.ts/,
  snapshotPathTemplate: '{testDir}/__screenshots__/{platform}/{arg}{ext}',
  use: { baseURL: 'http://127.0.0.1:6007', ...devices['iPhone 14'], browserName: 'chromium', deviceScaleFactor: 2 },
  expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.002, threshold: 0.05, animations: 'disabled', caret: 'hide' } },
  webServer: { command: 'node scripts/serve.mjs storybook-static 6007', url: 'http://127.0.0.1:6007/iframe.html', reuseExistingServer: true, timeout: 180000 },
});
