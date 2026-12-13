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

// Retensy cabinet kit (AppShell/Sidebar, Drawer, Menu, DateField, MultiSelect, InlineEdit, wide DataTable). Wide stories render at desktop width.
const cabinet = ['shell-screen', 'shell-desktop', 'shell-drawer-open', 'table-wide', 'drawer-screen', 'menu-open', 'fields-screen', 'multiselect-open', 'theme-overrides', 'chrome-screen', 'listbox-open', 'extras-fields', 'shell-extras', 'host-styles', 'third-fields', 'multiselect-tree-open', 'menu-rich-open', 'dialog-open', 'fifth-controls', 'fifth-chat', 'fifth-table', 'listbox-groups-open', 'fifth-overlays', 'sixth-misc', 'seventh-pickers'];
const wide = ['shell-desktop', 'table-wide', 'shell-extras'];
for (const id of cabinet) for (const [platform, scheme] of combos) {
  test(`cabinet ${id} ${platform} ${scheme}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: scheme });
    const isWide = wide.includes(id);
    if (isWide) await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(`/iframe.html?id=cabinet--${id}&viewMode=story&globals=platform:${platform};scheme:${scheme}`);
    await page.waitForSelector('.tnu-root[data-platform]');
    await page.waitForTimeout(500);
    if (!isWide) await page.setViewportSize({ width: 390, height: 844 });
    await expect(page).toHaveScreenshot(`cabinet-${id}-${platform}-${scheme}.png`);
  });
}

// appearance="cabinet" parity stories (Retensy-style preset, own AppRoot per story; platform is forced to web).
const parity = ['button-story', 'inputs', 'segtabs', 'inlineedit', 'multipicker', 'datefield', 'switch-story', 'skeleton-story', 'placeholder-story', 'alert-story', 'modal-story', 'dialogs', 'toast-story', 'tooltip-story', 'menu-story', 'drawer-story', 'iconbutton', 'section-story', 'sidebar-story'];
for (const id of parity) for (const scheme of ['light', 'dark'] as const) {
  test(`parity ${id} ${scheme}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: scheme });
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(`/iframe.html?id=parity--${id}&viewMode=story&globals=scheme:${scheme}`);
    await page.waitForSelector('.tnu-root[data-appearance="cabinet"]');
    await page.waitForTimeout(500);
    await expect(page).toHaveScreenshot(`parity-${id}-${scheme}.png`);
  });
}

// Session list + unified composer button (Sessions stories).
const sessionShots = ['session-list-screen', 'session-list-project', 'session-list-loading', 'session-list-empty-search', 'session-list-compact', 'project-sheet-open', 'composer-mic', 'composer-send'];
for (const id of sessionShots) for (const [platform, scheme] of combos) {
  test(`sessions ${id} ${platform} ${scheme}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: scheme });
    await page.goto(`/iframe.html?id=sessions--${id}&viewMode=story&globals=platform:${platform};scheme:${scheme}`);
    await page.waitForSelector('.tnu-root[data-platform]');
    await page.waitForTimeout(500);
    await expect(page).toHaveScreenshot(`sessions-${id}-${platform}-${scheme}.png`);
  });
}

// BotFather-look reference screens (the kit default).
for (const id of ['bot-list', 'settings-list']) for (const [platform, scheme] of combos) {
  test(`botfather ${id} ${platform} ${scheme}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: scheme });
    await page.goto(`/iframe.html?id=botfather--${id}&viewMode=story&globals=platform:${platform};scheme:${scheme}`);
    await page.waitForSelector('.tnu-root[data-platform]');
    await page.waitForTimeout(500);
    await expect(page).toHaveScreenshot(`botfather-${id}-${platform}-${scheme}.png`);
  });
}

// ContextMenu, folders, doodle wallpaper and ChatRow (pinned glow) stories.
const chatStories = ['fields-select-checkbox-chip-states--select-placeholder', 'fields-select-checkbox-chip-states--checkbox-indeterminate', 'fields-select-checkbox-chip-states--chip-danger', 'chat-context-menu-and-folders--chat-list-menu', 'chat-context-menu-and-folders--folders', 'chat-context-menu-and-folders--doodle-wallpaper', 'chatrow--list'];
for (const id of chatStories) for (const [platform, scheme] of combos) {
  test(`${id} ${platform} ${scheme}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: scheme });
    await page.goto(`/iframe.html?id=${id}&viewMode=story&globals=platform:${platform};scheme:${scheme}`);
    await page.waitForSelector('.tnu-root[data-platform]');
    await page.waitForTimeout(500);
    await expect(page).toHaveScreenshot(`${id}-${platform}-${scheme}.png`);
  });
}
