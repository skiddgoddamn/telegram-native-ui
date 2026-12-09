import { test, expect, type Page } from '@playwright/test';

test.use({ permissions: ['microphone'], launchOptions: { args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] } });

/** Real touch input through CDP: produces pointerType=touch pointer events like a finger. */
async function finger(page: Page) {
  const cdp = await page.context().newCDPSession(page);
  const send = (type: 'touchStart' | 'touchMove' | 'touchEnd', x?: number, y?: number) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: x === undefined ? [] : [{ x, y: y! }] });
  return {
    down: (x: number, y: number) => send('touchStart', x, y),
    move: (x: number, y: number) => send('touchMove', x, y),
    up: () => send('touchEnd'),
    async drag(from: [number, number], to: [number, number], steps = 8) {
      await send('touchStart', ...from);
      for (let i = 1; i <= steps; i++) { await send('touchMove', from[0] + ((to[0] - from[0]) * i) / steps, from[1] + ((to[1] - from[1]) * i) / steps); await page.waitForTimeout(16); }
      return { release: () => send('touchEnd') };
    },
  };
}

const open = async (page: Page, id: string) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(`/iframe.html?id=gestures--${id}&viewMode=story`);
  await page.waitForSelector('.tnu-root[data-platform]');
};

test.describe('voice record', () => {
  test('hold + release sends', async ({ page }) => {
    await open(page, 'voice-record');
    const b = (await page.locator('.tnu-composer__mic').boundingBox())!; const cx = b.x + b.width / 2, cy = b.y + b.height / 2;
    const f = await finger(page);
    await f.down(cx, cy); await expect(page.locator('.tnu-rec')).toBeVisible(); await page.waitForTimeout(600);
    await f.up();
    await expect(page.getByTestId('log')).toContainText('done:ok');
    await expect(page.locator('.tnu-rec')).toHaveCount(0);
  });
  test('swipe left cancels', async ({ page }) => {
    await open(page, 'voice-record');
    const b = (await page.locator('.tnu-composer__mic').boundingBox())!; const cx = b.x + b.width / 2, cy = b.y + b.height / 2;
    const f = await finger(page);
    await f.down(cx, cy); await expect(page.locator('.tnu-rec')).toBeVisible();
    await f.move(cx - 50, cy); await expect(page.locator('.tnu-rec__hint--active')).toBeVisible();
    await f.move(cx - 120, cy); await f.up();
    await expect(page.locator('.tnu-rec')).toHaveCount(0);
    await expect(page.getByTestId('log')).toHaveText('');
  });
  test('swipe up locks, then send finishes', async ({ page }) => {
    await open(page, 'voice-record');
    const b = (await page.locator('.tnu-composer__mic').boundingBox())!; const cx = b.x + b.width / 2, cy = b.y + b.height / 2;
    const f = await finger(page);
    await f.down(cx, cy); await f.move(cx, cy - 40); await f.move(cx, cy - 100); await f.up();
    await expect(page.getByRole('button', { name: 'Cancel' })).toBeVisible(); // locked state keeps recording after release
    await expect(page.locator('.tnu-rec')).toBeVisible();
    await page.waitForTimeout(400);
    await page.getByRole('button', { name: 'Send voice message' }).click();
    await expect(page.getByTestId('log')).toContainText('done:ok');
  });
  test('keyboard alternative: Enter locks, Escape cancels', async ({ page }) => {
    await open(page, 'voice-record');
    await page.getByRole('button', { name: 'Record voice message' }).focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('button', { name: 'Cancel' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('.tnu-rec')).toHaveCount(0);
    await expect(page.getByTestId('log')).toHaveText('');
  });
});

test.describe('bottom sheet snap', () => {
  const h = (page: Page) => page.locator('.tnu-sheet').evaluate((el) => el.getBoundingClientRect().height);
  test('drag handle up snaps to the tall point, drag down closes', async ({ page }) => {
    await open(page, 'sheet-snap');
    await expect(page.locator('.tnu-sheet')).toBeVisible();
    const vh = page.viewportSize()!.height;
    await expect.poll(() => h(page)).toBeGreaterThan(vh * 0.38);
    expect(await h(page)).toBeLessThan(vh * 0.45);
    const g = (await page.locator('.tnu-sheet__grab').boundingBox())!; const x = g.x + g.width / 2, y = g.y + g.height / 2;
    const f = await finger(page);
    const d = await f.drag([x, y], [x, y - vh * 0.4]); await d.release();
    await expect.poll(() => h(page)).toBeGreaterThan(vh * 0.76);
    const g2 = (await page.locator('.tnu-sheet__grab').boundingBox())!;
    const d2 = await f.drag([g2.x + g2.width / 2, g2.y + 10], [g2.x + g2.width / 2, g2.y + vh * 0.7], 12); await d2.release();
    await expect(page.getByTestId('state')).toHaveText('closed');
  });
  test('keyboard: arrows resize, arrow down at the lowest point closes', async ({ page }) => {
    await open(page, 'sheet-snap');
    const vh = page.viewportSize()!.height;
    const grab = page.getByRole('button', { name: 'Resize sheet' });
    await page.waitForTimeout(400); // let the open transition and its initial focus settle so the first key press measures from the resting snap
    await expect(async () => { await grab.focus(); await expect(grab).toBeFocused(); }).toPass();
    await page.keyboard.press('ArrowUp');
    await expect.poll(() => h(page)).toBeGreaterThan(vh * 0.76);
    await page.keyboard.press('ArrowDown');
    await expect.poll(() => h(page)).toBeLessThan(vh * 0.45);
    await page.keyboard.press('ArrowDown');
    await expect(page.getByTestId('state')).toHaveText('closed');
  });
});
