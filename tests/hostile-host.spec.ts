import { test, expect } from '@playwright/test';

test('a hostile global `button` rule does not leak into kit buttons', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/iframe.html?id=hostile-host--kit-buttons-ignore-global-button-rule&viewMode=story');
  await page.waitForSelector('.tnu-modal__close');
  const bad = await page.evaluate(() => {
    const out: string[] = [];
    for (const b of document.querySelectorAll<HTMLButtonElement>('button[class*="tnu-"]')) {
      const cs = getComputedStyle(b);
      if (cs.borderTopWidth !== '0px' && !b.className.includes('tnu-btn')) out.push(`${b.className}: border ${cs.borderTopWidth}`);
      if (cs.boxShadow.includes('rgb(0, 255, 0)')) out.push(`${b.className}: shadow`);
      if (cs.backgroundColor === 'rgb(255, 192, 203)') out.push(`${b.className}: pink`);
    }
    return out;
  });
  expect(bad).toEqual([]);
  // the Modal close button is a centered square inside the dialog corner, not shifted by the host's padding
  const close = page.locator('.tnu-modal__close');
  const box = (await close.boundingBox())!;
  const modal = (await page.locator('.tnu-modal').boundingBox())!;
  expect(box.x + box.width).toBeLessThanOrEqual(modal.x + modal.width);
  expect(box.y).toBeGreaterThanOrEqual(modal.y);
  expect(await close.evaluate((e) => getComputedStyle(e).paddingLeft)).toBe('0px');
});
