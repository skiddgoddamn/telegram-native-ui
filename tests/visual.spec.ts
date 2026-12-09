import { test, expect } from '@playwright/test';

const stories = ['wallet-home', 'chat-screen', 'settings-screen', 'paywall-screen', 'onboarding-screen', 'send-screen', 'result-success', 'result-error', 'states', 'sheets-screen', 'dashboard-screen'];
const combos = [['ios', 'light'], ['ios', 'dark'], ['android', 'light'], ['android', 'dark']] as const;

for (const id of stories) for (const [platform, scheme] of combos) {
  test(`${id} ${platform} ${scheme}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: scheme });
    await page.goto(`/iframe.html?id=screens--${id}&viewMode=story&globals=platform:${platform};scheme:${scheme}`);
    await page.waitForSelector('.tnu-root[data-platform]');
    await page.waitForTimeout(500);
    if (id !== 'chat-screen') await page.setViewportSize({ width: 390, height: Math.max(844, await page.evaluate(() => document.documentElement.scrollHeight)) });
    await expect(page).toHaveScreenshot(`${id}-${platform}-${scheme}.png`, { fullPage: id !== 'chat-screen' });
  });
}
