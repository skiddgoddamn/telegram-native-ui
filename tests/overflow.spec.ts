import { test, expect } from '@playwright/test';

const url = (id: string, scheme = 'light') => `/iframe.html?id=${id}&viewMode=story&globals=host:platform;platform:ios;scheme:${scheme}`;
// Main full-page stories: nothing may be wider than the phone viewport.
const pages = ['patterns-overflow--profile', 'patterns-overflow--feed', 'patterns-overflow--short-page', 'patterns-overflow--actions-in-list', 'patterns-overflow--text-fields', 'patterns-profile--card', 'patterns-profile--deck', 'patterns-profile--grid', 'screens--wallet-home', 'screens--settings-screen', 'screens--chat-screen', 'screens--dashboard-screen', 'screens--paywall-screen'];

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

for (const width of [360, 390]) for (const scheme of ['light', 'dark']) for (const id of ['patterns-overflow--feed', 'patterns-overflow--profile']) {
  test(`the fixed TabBar leaves the end of ${id} clear at ${width} ${scheme}, with a simulated iOS safe area`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme as 'light' | 'dark' });
    await page.setViewportSize({ width, height: 700 });
    await page.goto(url(id, scheme));
    await page.waitForSelector('.tnu-tabbar');
    await page.evaluate(() => { document.querySelector<HTMLElement>('.tnu-root')!.style.setProperty('--tg-safe-bottom', '34px'); });
    const space = await page.evaluate(() => document.querySelector<HTMLElement>('.tnu-root')!.style.getPropertyValue('--tnu-tabbar-space'));
    expect(space).toContain('calc(');
    const bar = await page.evaluate(() => { const r = document.querySelector('.tnu-tabbar')!.getBoundingClientRect(); return { top: r.top, bottom: r.bottom, pos: getComputedStyle(document.querySelector('.tnu-tabbar')!).position, vh: innerHeight }; });
    expect(bar.pos).toBe('fixed');
    expect(bar.vh - bar.bottom).toBeGreaterThanOrEqual(12 + 34 - 1); // gap + safe area under the bar
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    const tail = (await page.getByTestId('tail').boundingBox())!;
    const bar2 = (await page.locator('.tnu-tabbar').boundingBox())!;
    expect(tail.y + tail.height).toBeLessThanOrEqual(bar2.y);
    expect(bar2.x).toBeGreaterThanOrEqual(12 - 1);
  });
}

test('a short page keeps its content clear of the fixed TabBar and does not scroll', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 700 });
  await page.goto(url('patterns-overflow--short-page'));
  await page.waitForSelector('.tnu-tabbar');
  const tail = (await page.getByTestId('tail').boundingBox())!;
  const bar = (await page.locator('.tnu-tabbar').boundingBox())!;
  expect(tail.y + tail.height).toBeLessThanOrEqual(bar.y);
  expect(bar.y + bar.height).toBeLessThanOrEqual(700);
});

for (const scheme of ['light', 'dark']) test(`actions in a list are full-width Cell rows with no radius of their own (${scheme})`, async ({ page }) => {
  await page.emulateMedia({ colorScheme: scheme as 'light' | 'dark' });
  await page.goto(url('patterns-overflow--actions-in-list', scheme));
  await page.waitForSelector('.tnu-cell--action');
  const r = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('.tnu-section__body')].map((body) => {
    const bb = body.getBoundingClientRect(); const kids = [...body.children] as HTMLElement[];
    const cell = { height: parseFloat(getComputedStyle(kids.find((k) => k.classList.contains('tnu-cell') && !k.classList.contains('tnu-cell--action'))!).minHeight) };
    return kids.map((k, i) => { const b = k.getBoundingClientRect(), cs = getComputedStyle(k); return { w: Math.round(b.width), bw: Math.round(bb.width), h: Math.round(b.height), cellH: Math.round(cell.height), radius: cs.borderTopLeftRadius + cs.borderBottomLeftRadius, first: i === 0, last: i === kids.length - 1, action: k.matches('.tnu-cell--action, .tnu-btn') }; });
  }));
  for (const body of r) for (const k of body) { expect(k.w).toBe(k.bw); expect(k.radius, 'no radius on rows inside the group').toBe('0px0px'); if (k.action) expect(k.h).toBeGreaterThanOrEqual(k.cellH - 1); }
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

for (const width of [360, 390]) test(`ProfileDeck fill: no page scroll, buttons >= 44px between the card and the TabBar at ${width}`, async ({ page }) => {
  await page.setViewportSize({ width, height: 780 });
  await page.goto(url('patterns-profile--feed-fill-like-left'));
  await page.waitForSelector('.tnu-deck__btn');
  const m = await page.evaluate(() => {
    const r = (s: string) => document.querySelector(s)!.getBoundingClientRect();
    const btns = [...document.querySelectorAll('.tnu-deck__btn, .tnu-deck__extra')].map((e) => e.getBoundingClientRect());
    return { sh: document.documentElement.scrollHeight, ih: innerHeight, cardBottom: r('.tnu-deck__card--top').bottom, bar: r('.tnu-tabbar').top, tops: btns.map((b) => b.top), bottoms: btns.map((b) => b.bottom), min: Math.min(...btns.map((b) => Math.min(b.width, b.height))), first: document.querySelector('.tnu-deck__actions')!.firstElementChild!.getAttribute('aria-label') };
  });
  expect(m.sh).toBeLessThanOrEqual(m.ih);
  expect(m.min).toBeGreaterThanOrEqual(44);
  expect(Math.min(...m.tops)).toBeGreaterThanOrEqual(m.cardBottom); expect(Math.max(...m.bottoms)).toBeLessThanOrEqual(m.bar);
  expect(m.first).toBe('Like'); // likeDirection="left": like on the left
});
