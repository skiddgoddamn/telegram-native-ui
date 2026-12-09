import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
  testDir: 'e2e',
  use: { baseURL: 'http://127.0.0.1:3100', ...devices['iPhone 14'], browserName: 'chromium' },
  // Production build with strict CSP; mock WebApp is baked in by NEXT_PUBLIC_MOCK=1 because there is no Telegram in CI.
  webServer: { command: 'npm run build && npm run start -- -p 3100 -H 127.0.0.1', url: 'http://127.0.0.1:3100', timeout: 240_000, reuseExistingServer: false,
    env: { NEXT_PUBLIC_MOCK: '1', BOT_TOKEN: '123456:TEST-TOKEN-FOR-E2E' } },
});
