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
  await page.goto(`/iframe.html?id=patterns-gestures--${id}&viewMode=story&globals=host:platform`);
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

const openSessions = async (page: Page, id: string) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(`/iframe.html?id=patterns-sessions--${id}&viewMode=story&globals=host:platform`);
  await page.waitForSelector('.tnu-root[data-platform]');
};
const center = async (page: Page, sel: string) => { const b = (await page.locator(sel).boundingBox())!; return [b.x + b.width / 2, b.y + b.height / 2] as const; };

test.describe('unified mic/send button', () => {
  test('mic hold + release sends a voice message', async ({ page }) => {
    await openSessions(page, 'composer-mic');
    const [x, y] = await center(page, '.tnu-composer__act'); const f = await finger(page);
    await f.down(x, y); await expect(page.locator('.tnu-rec')).toBeVisible(); await page.waitForTimeout(500); await f.up();
    await expect(page.getByTestId('log')).toContainText('voice:ok');
  });
  test('short tap on send sends the text', async ({ page }) => {
    await openSessions(page, 'composer-send');
    const [x, y] = await center(page, '.tnu-composer__act'); const f = await finger(page);
    await f.down(x, y); await page.waitForTimeout(80); await f.up();
    await expect(page.getByTestId('log')).toContainText('send:Ship it');
    await expect(page.locator('.tnu-rec')).toHaveCount(0);
  });
  test('long press on send dictates and appends the transcript, without sending', async ({ page }) => {
    await openSessions(page, 'composer-send');
    const [x, y] = await center(page, '.tnu-composer__act'); const f = await finger(page);
    await f.down(x, y); await expect(page.locator('.tnu-rec')).toBeVisible({ timeout: 1500 }); await page.waitForTimeout(300); await f.up();
    await expect(page.getByTestId('log')).toContainText('dictate');
    await expect(page.getByTestId('log')).not.toContainText('send:');
    await expect(page.getByTestId('log')).not.toContainText('voice:');
    await expect(page.locator('.tnu-composer__input')).toHaveValue('Ship it dictated words');
  });
  test('dictation: swipe up locks and keeps recording, finish appends', async ({ page }) => {
    await openSessions(page, 'composer-send');
    const [x, y] = await center(page, '.tnu-composer__act'); const f = await finger(page);
    await f.down(x, y); await expect(page.locator('.tnu-rec')).toBeVisible({ timeout: 1500 });
    await f.move(x, y - 40); await f.move(x, y - 100); await f.up();
    await expect(page.getByRole('button', { name: 'Cancel' })).toBeVisible();
    await page.getByRole('button', { name: 'Finish dictation' }).click();
    await expect(page.locator('.tnu-composer__input')).toHaveValue('Ship it dictated words');
  });
  test('dictation: swipe left cancels and keeps the text', async ({ page }) => {
    await openSessions(page, 'composer-send');
    const [x, y] = await center(page, '.tnu-composer__act'); const f = await finger(page);
    await f.down(x, y); await expect(page.locator('.tnu-rec')).toBeVisible({ timeout: 1500 });
    await f.move(x - 50, y); await f.move(x - 120, y); await f.up();
    await expect(page.locator('.tnu-rec')).toHaveCount(0);
    await expect(page.getByTestId('log')).toContainText('cancel*');
    await expect(page.locator('.tnu-composer__input')).toHaveValue('Ship it');
  });
});

test.describe('session list touch', () => {
  test('no sticky hover color on touch: hover media is off and a cancelled press leaves no highlight behind', async ({ page }) => {
    await openSessions(page, 'session-list-screen');
    expect(await page.evaluate(() => matchMedia('(hover: hover)').matches)).toBe(false);
    const row = page.locator('.tnu-sess__btn').nth(3); const bg = () => row.evaluate((el) => getComputedStyle(el).backgroundColor);
    const [x, y] = await center(page, '.tnu-sess:nth-child(4) .tnu-sess__btn'); const f = await finger(page);
    const before = await bg();
    await f.down(x, y);
    await f.move(x, y + 5); await f.move(x, y - 120); await f.up();
    await expect.poll(bg).toBe(before);                              // finger left the row: nothing stays highlighted
  });
  test('tap selects the row, long press opens the row menu handler without selecting', async ({ page }) => {
    await openSessions(page, 'session-list-screen');
    const f = await finger(page);
    const [x, y] = await center(page, '.tnu-sess:nth-child(4) .tnu-sess__btn');
    await f.down(x, y); await page.waitForTimeout(60); await f.up();
    await expect(page.locator('.tnu-sess:nth-child(4) .tnu-sess__btn')).toHaveAttribute('aria-current', 'true');
    const [x1, y1] = await center(page, '.tnu-sess:nth-child(1) .tnu-sess__btn');
    await f.down(x1, y1); await page.waitForTimeout(650); await f.up();
    await expect(page.getByTestId('more')).toHaveText('more:1');
    await expect(page.locator('.tnu-sess:nth-child(1) .tnu-sess__btn')).not.toHaveAttribute('aria-current', 'true');
  });
  test('project selector sheet filters the list', async ({ page }) => {
    await openSessions(page, 'session-list-screen');
    await page.locator('.tnu-slh__proj').tap();
    await page.getByRole('radio', { name: /web/ }).tap();
    await expect(page.locator('.tnu-sess')).toHaveCount(2);
    await expect(page.locator('.tnu-slh__proj')).toContainText('web');
  });
});

test.describe('profile deck', () => {
  test('mouse drag 200px right swipes the top card and reveals the next', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/iframe.html?id=patterns-profile--deck-logged&viewMode=story&globals=host:platform');
    await page.waitForSelector('.tnu-deck__card--top');
    await expect(page.locator('.tnu-deck__card--top')).toContainText('Anna, 24');
    const b = (await page.locator('.tnu-deck__card--top').boundingBox())!;
    const x = b.x + b.width / 2, y = b.y + b.height * 0.6;
    await page.mouse.move(x, y); await page.mouse.down();
    await page.mouse.move(x + 100, y + 4, { steps: 8 }); await page.mouse.move(x + 200, y + 6, { steps: 8 });
    await page.mouse.up();
    await expect(page.locator('.tnu-deck__card--top')).toContainText('Ben, 28');
    await expect(page.getByTestId('log')).toHaveText('anna:right');
  });
  test('at rest the next card is hidden inside the top card box', async ({ page }) => {
    await page.goto('/iframe.html?id=patterns-profile--deck-physics&viewMode=story&globals=host:platform');
    const top = page.locator('.tnu-deck__card--top'), next = page.locator('.tnu-deck__card--next');
    await expect(top).toContainText('Anna, 24');
    const t = (await top.boundingBox())!, n = (await next.boundingBox())!;
    expect(n.x).toBeGreaterThanOrEqual(t.x - 0.5); expect(n.y).toBeGreaterThanOrEqual(t.y - 0.5);
    expect(n.x + n.width).toBeLessThanOrEqual(t.x + t.width + 0.5); expect(n.y + n.height).toBeLessThanOrEqual(t.y + t.height + 0.5);
    expect(Number(await next.evaluate((e) => getComputedStyle(e).opacity))).toBe(0);
  });
  test('physics: slow short drag springs back, fast short flick throws, still tap fires onCardTap', async ({ page }) => {
    await page.goto('/iframe.html?id=patterns-profile--deck-physics&viewMode=story&globals=host:platform');
    const top = page.locator('.tnu-deck__card--top');
    await expect(top).toContainText('Anna, 24');
    const b = (await top.boundingBox())!;
    const x = b.x + b.width / 2, y = b.y + b.height * 0.85;
    // slow 60px drag left (like side, likeDirection="left"): springs back
    await page.mouse.move(x, y); await page.mouse.down();
    for (let i = 1; i <= 6; i++) { await page.mouse.move(x - i * 10, y); await page.waitForTimeout(60); }
    await page.waitForTimeout(150); await page.mouse.up();
    await expect.poll(() => top.evaluate((el) => el.style.getPropertyValue('--tnu-deck-x'))).toBe('0px');
    await expect(top).toContainText('Anna, 24');
    // fast 60px flick to the left: thrown (velocity commit below the 96px threshold)
    // dispatched in-page at ~1.5px/ms (a real finger flick); the Playwright mouse is too slow under parallel load
    await top.evaluate(async (el, [x0, y0]) => {
      const ev = (type: string, cx: number) => el.dispatchEvent(new PointerEvent(type, { bubbles: true, pointerId: 9, pointerType: 'touch', isPrimary: true, clientX: cx, clientY: y0 }));
      ev('pointerdown', x0);
      for (let i = 1; i <= 6; i++) { await new Promise((r) => setTimeout(r, 8)); ev('pointermove', x0 - i * 12); }
      ev('pointerup', x0 - 72);
    }, [x, y] as const);
    await expect(page.getByTestId('log')).toHaveText('anna:right');
    await expect(top).toContainText('Ben, 28');
    // tap the middle of the photo (outside the carousel zones)
    const nb = (await top.boundingBox())!;
    await page.mouse.click(nb.x + nb.width / 2, nb.y + nb.height * 0.3);
    await expect(page.getByTestId('log')).toContainText('tap:ben');
  });
  test('scrollable card + fixed bar: wheel/vertical scroll does not swipe, bar sits above the TabBar, horizontal drag still swipes', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 780 });
    await page.goto('/iframe.html?id=patterns-profile--deck-scrollable-fixed&viewMode=story&globals=host:platform');
    const top = page.locator('.tnu-deck__card--top'); await expect(top).toContainText('Anna, 24');
    const scroller = top.locator('.tnu-deck__scroll');
    const b = (await top.boundingBox())!;
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await page.mouse.wheel(0, 600);
    await expect.poll(() => scroller.evaluate((el) => el.scrollTop)).toBeGreaterThan(100);
    await expect(top).toContainText('Anna, 24');
    const bar = (await page.locator('.tnu-deck__actions').boundingBox())!, tab = (await page.locator('.tnu-tabbar').boundingBox())!;
    expect(bar.y + bar.height).toBeLessThanOrEqual(tab.y); expect(tab.y - (bar.y + bar.height)).toBeLessThan(24);
    const x = b.x + b.width / 2, y = b.y + b.height * 0.4;
    await page.mouse.move(x, y); await page.mouse.down(); await page.mouse.move(x - 100, y + 3, { steps: 6 }); await page.mouse.move(x - 200, y + 5, { steps: 6 }); await page.mouse.up();
    await expect(top).toContainText('Ben, 28');
  });
});

test('skeletons match the loaded boxes (no layout shift)', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 900 });
  await page.goto('/iframe.html?id=patterns-profile--skeletons&viewMode=story&globals=host:platform');
  const boxes = async (sel: string) => page.locator(sel).evaluateAll((els) => els.map((e) => { const r = e.getBoundingClientRect(); return [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)]; }));
  await page.waitForSelector('.tnu-profile--sk');
  const skCards = await boxes('.tnu-card-grid > .tnu-profile, .tnu-cardgrid > .tnu-profile, .tnu-profile');
  const skPhotos = await boxes('.tnu-profile .tnu-carousel');
  const skRows = await boxes('.tnu-section .tnu-cell');
  await page.getByRole('button', { name: 'Show content' }).click();
  await page.waitForSelector('.tnu-profile:not(.tnu-profile--sk)');
  const near = (a: number[][], b: number[][], tol: number) => { expect(a.length).toBe(b.length); a.forEach((r, i) => r.forEach((v, j) => expect(Math.abs(v - b[i]![j]!), `box ${i}[${j}] ${r} vs ${b[i]}`).toBeLessThanOrEqual(tol))); };
  near(await boxes('.tnu-profile .tnu-carousel'), skPhotos, 1);
  near(await boxes('.tnu-section .tnu-cell'), skRows, 1);
  const cards = await boxes('.tnu-profile');
  near(cards.map((c) => c.slice(0, 3)), skCards.map((c) => c.slice(0, 3)), 1);
  cards.forEach((c, i) => expect(Math.abs(c[3]! - skCards[i]![3]!)).toBeLessThanOrEqual(2));
});
