import { test, expect } from '@playwright/test';

test('a hostile global `button` rule does not leak into kit buttons', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/iframe.html?id=patterns-hostile-host--kit-buttons-ignore-global-button-rule&viewMode=story&globals=host:platform');
  await page.waitForSelector('.tnu-modal__close');
  const bad = await page.evaluate(() => {
    const out: string[] = [];
    for (const b of document.querySelectorAll<HTMLElement>('button[class*="tnu-"], input.tnu-input, textarea.tnu-input, select.tnu-select, select.tnu-input')) {
      const cs = getComputedStyle(b);
      if (cs.borderTopWidth !== '0px' && !b.className.includes('tnu-btn') && b.tagName === 'BUTTON') out.push(`${b.className}: border ${cs.borderTopWidth}`);
      if (cs.paddingLeft === '13px' && cs.borderTopColor === 'rgb(255, 0, 0)') out.push(`${b.className}: hostile field style`);
      if (cs.boxShadow.includes('rgb(0, 255, 0)')) out.push(`${b.className}: shadow`);
      if (cs.backgroundColor === 'rgb(255, 192, 203)') out.push(`${b.className}: pink`);
    }
    return out;
  });
  expect(await page.locator('input.tnu-input, textarea.tnu-input, select.tnu-select, select.tnu-input').count()).toBeGreaterThanOrEqual(3);
  expect(bad).toEqual([]);
  // the Modal close button is a centered square inside the dialog corner, not shifted by the host's padding
  const close = page.locator('.tnu-modal__close');
  const box = (await close.boundingBox())!;
  const modal = (await page.locator('.tnu-modal').boundingBox())!;
  expect(box.x + box.width).toBeLessThanOrEqual(modal.x + modal.width);
  expect(box.y).toBeGreaterThanOrEqual(modal.y);
  expect(await close.evaluate((e) => getComputedStyle(e).paddingLeft)).toBe('0px');
});

test('a field is visible on a modal surface and a host input:hover cannot paint a square over it', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: 'dark' });
  await page.goto('/iframe.html?id=patterns-hostile-host--kit-buttons-ignore-global-button-rule&viewMode=story&globals=host:telegram;platform:tdesktop;scheme:dark');
  await page.waitForSelector('.tnu-field__control');
  await page.addStyleTag({ content: 'html body input:hover, html body textarea:hover { background: rgb(255, 0, 0); } .tnu-overlay { display: none !important; }' });
  const control = page.locator('.tnu-field__control').first();
  const info = await control.evaluate((el) => {
    const cs = getComputedStyle(el); let p: HTMLElement | null = el.parentElement; while (p && /rgba\(0, 0, 0, 0\)|transparent/.test(getComputedStyle(p).backgroundColor)) p = p.parentElement; const modal = getComputedStyle(p ?? document.body);
    return { bg: cs.backgroundColor, modalBg: modal.backgroundColor, border: cs.borderTopWidth + ' ' + cs.borderTopColor, radius: cs.borderTopLeftRadius };
  });
  expect(info.bg).not.toBe(info.modalBg);
  expect(info.border).not.toMatch(/rgba\(0, 0, 0, 0\)/);
  await control.hover();
  const hovered = await control.locator('input, textarea').first().evaluate((el) => ({ bg: getComputedStyle(el).backgroundColor, radius: getComputedStyle(el).borderTopLeftRadius }));
  expect(hovered.bg).not.toBe('rgb(255, 0, 0)');
  expect(hovered.radius).toBe(info.radius);
});

test('sidebar rows and segmented labels', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/iframe.html?id=patterns-cabinet-shell--desktop&viewMode=story&globals=host:platform;scheme:light');
  await page.waitForSelector('.tnu-sidebar__item');
  await page.addStyleTag({ content: 'html body button { font: inherit; text-align: left; }' });
  const sizes = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('.tnu-sidebar__item:not(.tnu-sidebar__item--sub)')].map((el) => getComputedStyle(el).fontSize));
  expect(sizes.length).toBeGreaterThan(1);
  expect(new Set(sizes).size).toBe(1);
  await page.goto('/iframe.html?id=patterns-parity--segtabs&viewMode=story&globals=host:platform;scheme:light');
  await page.waitForSelector('.tnu-seg__item');
  await page.addStyleTag({ content: 'html body button { text-align: left; }' });
  const off = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('.tnu-seg')].flatMap((seg) => [...seg.querySelectorAll<HTMLElement>('.tnu-seg__item')].map((it) => {
    const r = document.createRange(); r.selectNodeContents(it); const t = r.getBoundingClientRect(); const b = it.getBoundingClientRect();
    return Math.abs((t.left + t.right) / 2 - (b.left + b.right) / 2);
  })));
  expect(off.length).toBeGreaterThan(1);
  for (const d of off) expect(d).toBeLessThan(1.5);
});

test('Select trigger keeps its inner left padding with a hostile `button{padding:0}` and a host class on a plain trigger', async ({ page }) => {
  await page.goto('/iframe.html?id=patterns-field-states--select-trigger-padding&viewMode=story&globals=host:platform');
  await page.waitForSelector('[data-testid="cabinet-plain"] .tnu-lb__trigger');
  // the host sheet loads BEFORE the kit sheet (as with a lazily imported kit): same specificity, so only the reset's own selector decides
  await page.evaluate(() => { const st = [...document.querySelectorAll('style')].find((x) => x.textContent?.includes('.host-select')); if (st) document.head.prepend(st); });
  for (const id of ['default', 'cabinet-default']) {
    // default field: the inner padding is on the field frame around the trigger
    expect(await page.locator(`[data-testid="${id}"] .tnu-field__control`).evaluate((e) => parseFloat(getComputedStyle(e).paddingLeft)), id).toBeGreaterThan(0);
  }
  for (const id of ['plain', 'cabinet-plain']) {
    expect(await page.locator(`[data-testid="${id}"] .tnu-lb__trigger`).evaluate((e) => parseFloat(getComputedStyle(e).paddingLeft)), id).toBe(16);
  }
});
