import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Page-level rules are the host app's job (story iframes have no <main>/<h1>), not the kit's.
const PAGE_LEVEL = ['page-has-heading-one', 'landmark-one-main', 'region'];
const stories = ['wallet-home', 'chat-screen', 'settings-screen', 'paywall-screen', 'onboarding-screen', 'send-screen', 'result-success', 'result-error', 'states', 'sheets-screen', 'dashboard-screen', 'emoji-pack'];
const gestureStories = ['voice-record', 'sheet-snap'];

for (const scheme of ['light', 'dark'] as const) for (const id of [...stories, ...gestureStories]) {
  test(`axe ${id} ${scheme}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: scheme });
    await page.goto(`/iframe.html?id=${gestureStories.includes(id) ? 'gestures' : 'screens'}--${id}&viewMode=story&globals=platform:ios;scheme:${scheme}`);
    await page.waitForSelector('.tnu-root[data-platform]');
    await page.waitForTimeout(400);
    const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice']).disableRules(PAGE_LEVEL).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ') + ' ' + (n.any[0]?.message ?? '').slice(0, 120)).join(' | ')}`)).toEqual([]);
  });
}
