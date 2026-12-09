import { describe, it, expect } from 'vitest';
import { createHmac } from 'node:crypto';
import { validateInitData, buildCsp, generateNonce } from './index';

const TOKEN = '123456:TEST-TOKEN';
function sign(fields: Record<string, string>, token = TOKEN): string {
  const check = Object.entries(fields).sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => `${k}=${v}`).join('\n');
  const secret = createHmac('sha256', 'WebAppData').update(token).digest();
  const hash = createHmac('sha256', secret).update(check).digest('hex');
  return new URLSearchParams({ ...fields, hash }).toString();
}
const now = Math.floor(Date.now() / 1000);
const user = JSON.stringify({ id: 42, first_name: 'Ann' });

describe('validateInitData', () => {
  it('accepts a correctly signed fresh payload', () => {
    const r = validateInitData(sign({ auth_date: String(now), user, query_id: 'q' }), TOKEN);
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.user?.id).toBe(42);
  });
  it('rejects a tampered payload', () => {
    const s = sign({ auth_date: String(now), user }).replace('Ann', 'Eve');
    expect(validateInitData(s, TOKEN)).toMatchObject({ ok: false, reason: 'bad_hash' });
  });
  it('rejects the wrong bot token', () => {
    expect(validateInitData(sign({ auth_date: String(now), user }), 'other:token')).toMatchObject({ ok: false, reason: 'bad_hash' });
  });
  it('rejects expired auth_date', () => {
    const s = sign({ auth_date: String(now - 7200), user });
    expect(validateInitData(s, TOKEN, { maxAgeSeconds: 3600 })).toMatchObject({ ok: false, reason: 'expired' });
  });
  it('rejects future auth_date and missing hash/empty', () => {
    expect(validateInitData(sign({ auth_date: String(now + 3600), user }), TOKEN)).toMatchObject({ ok: false, reason: 'expired' });
    expect(validateInitData('auth_date=1', TOKEN)).toMatchObject({ ok: false, reason: 'missing_hash' });
    expect(validateInitData('', TOKEN)).toMatchObject({ ok: false, reason: 'empty' });
  });
});

describe('buildCsp', () => {
  it('uses nonce + strict-dynamic and no unsafe-inline for scripts or styles', () => {
    const csp = buildCsp({ nonce: 'abc' });
    expect(csp).toContain("script-src 'self' 'nonce-abc' 'strict-dynamic' https://telegram.org");
    expect(csp).not.toMatch(/unsafe-inline|unsafe-eval/);
    expect(csp).toContain("frame-ancestors https://web.telegram.org");
  });
  it('allows dev eval only when asked', () => { expect(buildCsp({ nonce: 'a', dev: true })).toContain("'unsafe-eval'"); });
  it('nonces are unique base64', () => { expect(generateNonce()).not.toBe(generateNonce()); expect(generateNonce()).toMatch(/^[A-Za-z0-9+/=]+$/); });
});

describe('validateInitData hardening', () => {
  it('rejects duplicate keys, non-hex or padded hashes, bad users and an empty token', () => {
    const ok = sign({ auth_date: String(now), user });
    expect(validateInitData(ok + '&auth_date=1', TOKEN)).toMatchObject({ ok: false, reason: 'bad_format' });
    expect(validateInitData(ok + 'zz', TOKEN)).toMatchObject({ ok: false, reason: 'bad_hash' });
    expect(validateInitData(sign({ auth_date: String(now), user: '"x"' }), TOKEN)).toMatchObject({ ok: false, reason: 'bad_format' });
    expect(validateInitData(sign({ auth_date: String(now), user: '{"id":"7"}' }), TOKEN)).toMatchObject({ ok: false, reason: 'bad_format' });
    expect(validateInitData('a=' + 'x'.repeat(9000) + '&hash=00', TOKEN)).toMatchObject({ ok: false, reason: 'bad_format' });
    expect(() => validateInitData(ok, '')).toThrow();
  });
});
describe('buildCsp injection', () => {
  it('rejects values that could add directives or split the header', () => {
    expect(() => buildCsp({ nonce: "a'; script-src *" })).toThrow();
    expect(() => buildCsp({ nonce: 'abc', connectSrc: ['https://x.com; script-src *'] })).toThrow();
    expect(() => buildCsp({ nonce: 'abc', imgSrc: ['https://x.com\r\nSet-Cookie: a=b'] })).toThrow();
  });
});

describe('edge-safe csp module and extra sources', () => {
  it('generateNonce uses Web Crypto only and is 16 random bytes in base64', async () => {
    const m = await import('./csp');
    const n = m.generateNonce();
    expect(n).toMatch(/^[A-Za-z0-9+/]{22}==$/);
    expect(n).not.toBe(m.generateNonce());
  });
  it('adds script/style/frame sources and the optional style-src-attr allowance', () => {
    const csp = buildCsp({ nonce: 'abc', scriptSrc: ['https://js.x.com'], styleSrc: ['https://fonts.googleapis.com'], frameSrc: ['https://pay.x.com'], styleAttr: true });
    expect(csp).toContain("script-src 'self' 'nonce-abc' 'strict-dynamic' https://telegram.org https://js.x.com");
    expect(csp).toContain("style-src 'self' https://fonts.googleapis.com;");
    expect(csp).toContain("style-src-attr 'unsafe-inline'");
    expect(csp).toContain("frame-src 'self' https://pay.x.com");
    expect(buildCsp({ nonce: 'abc' })).not.toContain('style-src-attr');
    expect(buildCsp({ nonce: 'abc' })).not.toContain('frame-src');
  });
  it('rejects header injection through the new options', () => {
    for (const k of ['scriptSrc', 'styleSrc', 'frameSrc'] as const) expect(() => buildCsp({ nonce: 'abc', [k]: ['https://x.com; script-src *'] })).toThrow();
  });
});
