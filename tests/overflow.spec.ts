import { test, expect } from '@playwright/test';

const url = (id: string, scheme = 'light') => `/iframe.html?id=${id}&viewMode=story&globals=host:platform;platform:ios;scheme:${scheme}`;
// Main full-page stories: nothing may be wider than the phone viewport.
const pages = ['patterns-overflow--profile', 'patterns-overflow--feed', 'patterns-overflow--pinned-tab-bar', 'patterns-overflow--button-in-section', 'patterns-overflow--text-fields', 'patterns-profile--card', 'patterns-profile--deck', 'patterns-profile--grid', 'screens--wallet-home', 'screens--settings-screen', 'screens--chat-screen', 'screens--dashboard-screen', 'screens--paywall-screen'];

for (const width of [360, 390]) for (const id of pages) {
  test(`no horizontal scroll ${id} at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto(url(id));
    await page.waitForSelector('.tnu-root[data-platform]');
    await page.waitForTimeout(300);
    const m = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
    expect(m.sw).toBeLessThanOrEqual(m.cw);
  });
}

test('Page and the root clip a stray wide child instead of scrolling sideways', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto(url('patterns-overflow--feed'));
  await page.waitForSelector('.tnu-page');
  await page.evaluate(() => { const d = document.createElement('div'); d.style.cssText = 'width:900px;height:10px'; document.querySelector('.tnu-page')!.appendChild(d); });
  const m = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, ox: getComputedStyle(document.querySelector('.tnu-page')!).overflowX }));
  expect(m.ox).toBe('clip');
  expect(m.sw).toBeLessThanOrEqual(m.cw);
});

test('a TabBar pinned outside the Page leaves the end of the page reachable', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 700 });
  await page.goto(url('patterns-overflow--pinned-tab-bar'));
  await page.waitForSelector('.tnu-tabbar');
  expect(await page.evaluate(() => document.querySelector<HTMLElement>('.tnu-root')!.style.getPropertyValue('--tnu-tabbar-space'))).not.toBe('');
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  const tail = (await page.getByTestId('tail').boundingBox())!;
  const bar = (await page.locator('.tnu-tabbar').boundingBox())!;
  expect(tail.y + tail.height).toBeLessThanOrEqual(bar.y);
});

test('a TabBar directly in the Page does not add reserved room twice', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 700 });
  await page.goto(url('patterns-overflow--feed'));
  await page.waitForSelector('.tnu-tabbar');
  const pad = await page.evaluate(() => getComputedStyle(document.querySelector('.tnu-page')!).paddingBottom);
  expect(parseFloat(pad)).toBeLessThan(40);
});

for (const scheme of ['light', 'dark']) test(`a Button inside a Section stays on the card surface (${scheme})`, async ({ page }) => {
  await page.emulateMedia({ colorScheme: scheme as 'light' | 'dark' });
  await page.goto(url('patterns-overflow--button-in-section', scheme));
  await page.waitForSelector('.tnu-section__row');
  const r = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('.tnu-section__row')].map((row) => {
    const cell = row.parentElement!.querySelector<HTMLElement>('.tnu-cell')!;
    const b = row.getBoundingClientRect(), body = row.parentElement!.getBoundingClientRect(), btn = row.firstElementChild!.getBoundingClientRect();
    return { bg: getComputedStyle(row).backgroundColor, cellBg: getComputedStyle(cell).backgroundColor, full: Math.abs(b.width - body.width) < 1, inset: btn.left - b.left };
  }));
  expect(r.length).toBe(2);
  for (const x of r) { expect(x.bg).toBe(x.cellBg); expect(x.full).toBe(true); expect(x.inset).toBeGreaterThanOrEqual(12); }
});

test('on touch every text-entry control is at least 16px (no focus zoom)', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  for (const appearance of ['telegram', 'cabinet']) {
    await page.goto(`/iframe.html?id=patterns-overflow--text-fields&viewMode=story&globals=host:platform;platform:ios;scheme:light;appearance:${appearance}`);
    await page.waitForSelector('.tnu-input');
    expect(await page.evaluate(() => matchMedia('(pointer: coarse)').matches)).toBe(true);
    const sizes = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('.tnu-root input, .tnu-root textarea, .tnu-root select')].filter((e) => (e as HTMLInputElement).type !== 'hidden').map((e) => `${e.className}: ${parseFloat(getComputedStyle(e).fontSize)}`));
    expect(sizes.length).toBeGreaterThanOrEqual(5);
    for (const s of sizes) expect(parseFloat(s.split(': ')[1]!), s).toBeGreaterThanOrEqual(16);
  }
  await ctx.close();
});

// Triggers keep their padding when the host ships `button, input, select, textarea { padding: 0; border: 0; ... }`, whether it loads before or after the kit CSS.
const triggers = ['components-segmentedcontrol--many-items', 'patterns-control-sampler--controls', 'patterns-control-sampler--fields', 'patterns-control-sampler--pickers-and-cards', 'components-button--variants', 'components-searchbar--with-action', 'patterns-field-states--select-placeholder', 'components-listboxselect--open', 'components-multiselect--open'];
for (const id of triggers) test(`hostile host reset keeps kit control padding: ${id}`, async ({ page }) => {
  await page.goto(url(id));
  await page.waitForSelector('.tnu-root[data-platform]');
  const snap = () => page.evaluate(() => [...document.querySelectorAll<HTMLElement>('button[class*="tnu-"], input[class*="tnu-"], textarea[class*="tnu-"], select[class*="tnu-"]')].map((e) => { const c = getComputedStyle(e); return `${e.tagName}.${e.className}|${c.paddingTop} ${c.paddingRight} ${c.paddingBottom} ${c.paddingLeft}|${c.borderTopWidth}|${c.borderTopLeftRadius}`; }));
  const base = await snap();
  expect(base.length).toBeGreaterThan(0);
  const hostile = 'button, input, select, textarea { padding: 0; border: 0; background: none; border-radius: 0; margin: 0; }';
  await page.addStyleTag({ content: hostile });
  expect(await snap()).toEqual(base);
});
