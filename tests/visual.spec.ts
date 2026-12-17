import { test, expect } from '@playwright/test';

const stories = ['wallet-home', 'chat-screen', 'settings-screen', 'paywall-screen', 'onboarding-screen', 'send-screen', 'result-success', 'result-error', 'states', 'sheets-screen', 'dashboard-screen'];
const combos = [['ios', 'light'], ['ios', 'dark'], ['android', 'light'], ['android', 'dark']] as const;

for (const id of stories) for (const [platform, scheme] of combos) {
  test(`${id} ${platform} ${scheme}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: scheme });
    await page.goto(`/iframe.html?id=screens--${id}&viewMode=story&globals=host:platform;platform:${platform};scheme:${scheme}`);
    await page.waitForSelector('.tnu-root[data-platform]');
    await page.waitForTimeout(500);
    if (id !== 'chat-screen') await page.setViewportSize({ width: 390, height: Math.max(844, await page.evaluate(() => document.documentElement.scrollHeight)) });
    await expect(page).toHaveScreenshot(`${id}-${platform}-${scheme}.png`, { fullPage: id !== 'chat-screen' });
  });
}

// Retensy cabinet kit (AppShell/Sidebar, Drawer, Menu, DateField, MultiSelect, InlineEdit, wide DataTable). Wide stories render at desktop width.
const cabinet = ['patterns-cabinet-shell--phone', 'patterns-cabinet-shell--desktop', 'patterns-cabinet-shell--drawer-open', 'components-datatable--wide', 'components-drawer--default', 'components-menu--open', 'patterns-control-sampler--fields', 'components-multiselect--open', 'patterns-host-integration--theme-overrides', 'patterns-host-integration--page-chrome', 'components-listboxselect--open', 'patterns-control-sampler--color-and-plan', 'patterns-cabinet-shell--custom-icons-and-panel', 'patterns-host-integration--host-styles', 'patterns-control-sampler--time-tabs-and-states', 'components-multiselect--tree-open', 'components-menu--rich-open', 'components-dialog--prompt-open', 'patterns-control-sampler--controls', 'components-chat--conversation', 'components-datatable--expandable-rows', 'components-listboxselect--groups-open', 'components-modal--open', 'patterns-control-sampler--menus-tooltips-and-errors', 'patterns-control-sampler--pickers-and-cards'];
const wide = ['patterns-cabinet-shell--desktop', 'components-datatable--wide', 'patterns-cabinet-shell--custom-icons-and-panel'];
for (const id of cabinet) for (const [platform, scheme] of combos) {
  test(`cabinet ${id} ${platform} ${scheme}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: scheme });
    const isWide = wide.includes(id);
    if (isWide) await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(`/iframe.html?id=${id}&viewMode=story&globals=host:platform;platform:${platform};scheme:${scheme}`);
    await page.waitForSelector('.tnu-root[data-platform]');
    await page.waitForTimeout(500);
    if (!isWide) await page.setViewportSize({ width: 390, height: 844 });
    await expect(page).toHaveScreenshot(`${id.replace('--', '-')}-${platform}-${scheme}.png`);
  });
}

// appearance="cabinet" parity stories (Retensy-style preset, own AppRoot per story; platform is forced to web).
const parity = ['button-story', 'inputs', 'segtabs', 'inlineedit', 'multipicker', 'datefield', 'switch-story', 'skeleton-story', 'placeholder-story', 'alert-story', 'modal-story', 'dialogs', 'toast-story', 'tooltip-story', 'menu-story', 'drawer-story', 'iconbutton', 'section-story', 'sidebar-story'];
for (const id of parity) for (const scheme of ['light', 'dark'] as const) {
  test(`parity ${id} ${scheme}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: scheme });
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(`/iframe.html?id=patterns-parity--${id}&viewMode=story&globals=host:platform;scheme:${scheme}`);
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
    await page.goto(`/iframe.html?id=patterns-sessions--${id}&viewMode=story&globals=host:platform;platform:${platform};scheme:${scheme}`);
    await page.waitForSelector('.tnu-root[data-platform]');
    await page.waitForTimeout(500);
    await expect(page).toHaveScreenshot(`sessions-${id}-${platform}-${scheme}.png`);
  });
}

// BotFather-look reference screens (the kit default).
for (const id of ['bot-list', 'settings-list']) for (const [platform, scheme] of combos) {
  test(`botfather ${id} ${platform} ${scheme}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: scheme });
    await page.goto(`/iframe.html?id=patterns-botfather--${id}&viewMode=story&globals=host:platform;platform:${platform};scheme:${scheme}`);
    await page.waitForSelector('.tnu-root[data-platform]');
    await page.waitForTimeout(500);
    await expect(page).toHaveScreenshot(`botfather-${id}-${platform}-${scheme}.png`);
  });
}

// ContextMenu, folders, doodle wallpaper and ChatRow (pinned glow) stories.
const chatStories = ['patterns-field-states--select-placeholder', 'patterns-field-states--checkbox-indeterminate', 'patterns-field-states--chip-danger', 'patterns-field-states--input-in-section', 'patterns-chat-context-menu-and-folders--chat-list-menu', 'patterns-chat-context-menu-and-folders--folders', 'patterns-chat-context-menu-and-folders--doodle-wallpaper', 'components-chatrow--list'];
for (const id of chatStories) for (const [platform, scheme] of combos) {
  test(`${id} ${platform} ${scheme}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: scheme });
    await page.goto(`/iframe.html?id=${id}&viewMode=story&globals=host:platform;platform:${platform};scheme:${scheme}`);
    await page.waitForSelector('.tnu-root[data-platform]');
    await page.waitForTimeout(500);
    await expect(page).toHaveScreenshot(`${id}-${platform}-${scheme}.png`);
  });
}

// Actions in a grouped list: full-width Cell-style rows, radius only at the group edges.
for (const [platform, scheme] of combos) {
  test(`actions in list ${platform} ${scheme}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: scheme });
    await page.goto(`/iframe.html?id=patterns-overflow--actions-in-list&viewMode=story&globals=host:platform;platform:${platform};scheme:${scheme}`);
    await page.waitForSelector('.tnu-cell--action');
    await page.waitForTimeout(300);
    await expect(page).toHaveScreenshot(`actions-in-list-${platform}-${scheme}.png`);
  });
}

// ProfileDeck filling the page between header and TabBar, with the app action and like on the left, at both phone widths.
for (const width of [360, 390]) for (const [platform, scheme] of combos) {
  test(`profile deck fill like-left ${width} ${platform} ${scheme}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: scheme });
    await page.setViewportSize({ width, height: 780 });
    await page.goto(`/iframe.html?id=patterns-profile--feed-fill-like-left&viewMode=story&globals=host:platform;platform:${platform};scheme:${scheme}`);
    await page.waitForSelector('.tnu-deck__btn');
    await page.waitForTimeout(400);
    await expect(page).toHaveScreenshot(`profile-deck-fill-${width}-${platform}-${scheme}.png`);
  });
}
