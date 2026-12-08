import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

export interface InitDataUser { id: number; first_name?: string; last_name?: string; username?: string; language_code?: string; is_premium?: boolean; photo_url?: string }
export type InitDataResult =
  | { ok: true; user?: InitDataUser; authDate: number; startParam?: string; data: Record<string, string> }
  | { ok: false; reason: 'empty' | 'missing_hash' | 'bad_hash' | 'expired' | 'bad_format' };

/**
 * Validates Telegram Mini App `initData` on YOUR server (https://core.telegram.org/bots/webapps#validating-data-received-via-the-mini-app).
 * HMAC-SHA256 with timing-safe compare, plus an `auth_date` TTL (default 1h) and a small future-skew tolerance.
 */
export function validateInitData(initData: string, botToken: string, opts: { maxAgeSeconds?: number; now?: number } = {}): InitDataResult {
  if (!initData) return { ok: false, reason: 'empty' };
  const params = new URLSearchParams(initData);
  const hash = params.get('hash');
  if (!hash) return { ok: false, reason: 'missing_hash' };
  params.delete('hash');
  const check = [...params.entries()].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)).map(([k, v]) => `${k}=${v}`).join('\n');
  const secret = createHmac('sha256', 'WebAppData').update(botToken).digest();
  const expected = createHmac('sha256', secret).update(check).digest();
  let given: Buffer;
  try { given = Buffer.from(hash, 'hex'); } catch { return { ok: false, reason: 'bad_hash' }; }
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return { ok: false, reason: 'bad_hash' };
  const authDate = Number(params.get('auth_date'));
  if (!Number.isFinite(authDate) || authDate <= 0) return { ok: false, reason: 'bad_format' };
  const now = opts.now ?? Math.floor(Date.now() / 1000);
  const maxAge = opts.maxAgeSeconds ?? 3600;
  if (now - authDate > maxAge || authDate - now > 60) return { ok: false, reason: 'expired' };
  let user: InitDataUser | undefined;
  const rawUser = params.get('user');
  if (rawUser) { try { user = JSON.parse(rawUser) as InitDataUser; } catch { return { ok: false, reason: 'bad_format' }; } }
  return { ok: true, user, authDate, startParam: params.get('start_param') ?? undefined, data: Object.fromEntries(params.entries()) };
}

export function generateNonce(): string { return randomBytes(16).toString('base64'); }

export interface CspOptions {
  nonce: string;
  /** Next dev needs eval for HMR; never enable in production. */
  dev?: boolean;
  /** Extra origins for img/connect, e.g. your API. */
  connectSrc?: string[];
  imgSrc?: string[];
  reportUri?: string;
}

/**
 * Strict CSP for a Mini App: nonce + strict-dynamic scripts (telegram.org allow-listed as fallback for old browsers),
 * `'self'`-only styles (the kit ships one static CSS file and sets variables via CSSOM), and Telegram web frame-ancestors.
 */
export function buildCsp(o: CspOptions): string {
  const d = [
    `default-src 'self'`,
    `script-src 'self' 'nonce-${o.nonce}' 'strict-dynamic' https://telegram.org${o.dev ? " 'unsafe-eval'" : ''}`,
    // dev server injects <style> for HMR; production stays 'self' only.
    `style-src 'self'${o.dev ? " 'unsafe-inline'" : ''}`,
    `img-src 'self' data: blob: https://t.me https://*.telegram.org${o.imgSrc?.length ? ' ' + o.imgSrc.join(' ') : ''}`,
    `font-src 'self'`,
    `connect-src 'self'${o.dev ? ' ws: wss:' : ''}${o.connectSrc?.length ? ' ' + o.connectSrc.join(' ') : ''}`,
    `media-src 'self' blob:`,
    `object-src 'none'`, `base-uri 'none'`, `form-action 'self'`,
    `frame-ancestors https://web.telegram.org https://webk.telegram.org https://webz.telegram.org https://*.telegram.org`,
  ];
  if (o.reportUri) d.push(`report-uri ${o.reportUri}`);
  return d.join('; ');
}
export * from './emoji';
