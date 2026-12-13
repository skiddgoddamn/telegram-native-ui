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
