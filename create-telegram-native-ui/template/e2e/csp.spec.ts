import { test, expect, type Page } from '@playwright/test';
import { createHmac } from 'node:crypto';

const ROUTES = ['/', '/chat', '/paywall', '/settings'];

async function collectViolations(page: Page) {
  const found: string[] = [];
  await page.addInitScript(() => {
    (window as unknown as { __csp: string[] }).__csp = [];
    document.addEventListener('securitypolicyviolation', (e) => (window as unknown as { __csp: string[] }).__csp.push(`${e.violatedDirective} ${e.blockedURI}`));
  });
  page.on('console', (m) => { if (/Content Security Policy|Refused to/i.test(m.text())) found.push(m.text()); });
  return async () => [...found, ...(await page.evaluate(() => (window as unknown as { __csp: string[] }).__csp))];
}

for (const route of ROUTES) {
  test(`no CSP violations on ${route}`, async ({ page }) => {
    const violations = await collectViolations(page);
    // telegram.org is unreachable/irrelevant offline; block it so the test is hermetic.
    await page.route('https://telegram.org/**', (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }));
    const resp = await page.goto(route);
    const csp = resp!.headers()['content-security-policy']!;
    expect(csp).toMatch(/script-src 'self' 'nonce-[^']+' 'strict-dynamic'/);
    expect(csp).not.toMatch(/unsafe-inline|unsafe-eval/);
    await page.waitForSelector('.tnu-root[data-platform]');
    await page.waitForTimeout(600);
    expect(await violations()).toEqual([]);
    // every inline script must carry the nonce
    const bare = await page.$$eval('script:not([src]):not([nonce])', (s) => s.length);
    expect(bare).toBe(0);
  });
}

test('interactions stay violation free (sheet, toast)', async ({ page }) => {
  const violations = await collectViolations(page);
  await page.route('https://telegram.org/**', (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }));
  await page.goto('/');
  await page.getByRole('button', { name: 'Send' }).click();
  await expect(page.getByRole('status').filter({ hasText: 'wire this' })).toBeVisible();
  expect(await violations()).toEqual([]);
});

test('server rejects forged initData and accepts a signed one', async ({ request }) => {
  const bad = await request.post('/api/auth', { data: { initData: 'auth_date=1&hash=00' } });
  expect(bad.status()).toBe(401);
  const fields = { auth_date: String(Math.floor(Date.now() / 1000)), user: JSON.stringify({ id: 7, first_name: 'Eve' }) };
  const check = Object.entries(fields).sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => `${k}=${v}`).join('\n');
  const secret = createHmac('sha256', 'WebAppData').update('123456:TEST-TOKEN-FOR-E2E').digest();
  const hash = createHmac('sha256', secret).update(check).digest('hex');
  const ok = await request.post('/api/auth', { data: { initData: new URLSearchParams({ ...fields, hash }).toString() } });
  expect(ok.status()).toBe(200);
  expect((await ok.json()).user.id).toBe(7);
});
