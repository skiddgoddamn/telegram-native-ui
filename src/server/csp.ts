/** Edge-safe: no Node imports, so this file can run in middleware / `proxy.ts` on any runtime with Web Crypto. */

/** Random per-request nonce (128 bits, base64) from Web Crypto (`globalThis.crypto`), which exists in Node 19+, edge runtimes and browsers. */
export function generateNonce(): string {
  const bytes = new Uint8Array(16);
  globalThis.crypto.getRandomValues(bytes);
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin);
}

export interface CspOptions {
  nonce: string;
  /** Next dev needs eval for HMR; never enable in production. */
  dev?: boolean;
  /** Extra origins appended to each directive, e.g. your API in `connectSrc`, a CDN in `imgSrc`. */
  connectSrc?: string[];
  imgSrc?: string[];
  /** Extra script origins (the nonce + strict-dynamic policy ignores them in modern browsers; they are the legacy fallback). */
  scriptSrc?: string[];
  /** Extra stylesheet origins (e.g. a font stylesheet host). */
  styleSrc?: string[];
  /** Adds a `frame-src` directive (default is `default-src 'self'`), e.g. a payment iframe origin. */
  frameSrc?: string[];
  /** Allow inline `style=""` attributes (`style-src-attr 'unsafe-inline'`) for libraries that set them. Stylesheets and `<style>` stay strict. Default false. */
  styleAttr?: boolean;
  reportUri?: string;
}
const UNSAFE = /[;,\s'"\r\n]/;
/**
 * Strict CSP for a Mini App: nonce + strict-dynamic scripts (telegram.org allow-listed as fallback for old browsers),
 * `'self'`-only styles (the kit ships one static CSS file and sets variables via CSSOM), and Telegram web frame-ancestors.
 */
export function buildCsp(o: CspOptions): string {
  if (!/^[A-Za-z0-9+/_-]+=*$/.test(o.nonce)) throw new Error('buildCsp: nonce must be base64/base64url');
  // Values are spliced into a header: reject anything that could add directives or split the header.
  for (const v of [...(o.connectSrc ?? []), ...(o.imgSrc ?? []), ...(o.scriptSrc ?? []), ...(o.styleSrc ?? []), ...(o.frameSrc ?? []), ...(o.reportUri ? [o.reportUri] : [])]) if (UNSAFE.test(v)) throw new Error(`buildCsp: unsafe source "${v}"`);
  const add = (l?: string[]) => (l?.length ? ' ' + l.join(' ') : '');
  const d = [
    `default-src 'self'`,
    `script-src 'self' 'nonce-${o.nonce}' 'strict-dynamic' https://telegram.org${add(o.scriptSrc)}${o.dev ? " 'unsafe-eval'" : ''}`,
    // dev server injects <style> for HMR; production stays 'self' only.
    `style-src 'self'${add(o.styleSrc)}${o.dev ? " 'unsafe-inline'" : ''}`,
    ...(o.styleAttr ? [`style-src-attr 'unsafe-inline'`] : []),
    `img-src 'self' data: blob: https://t.me https://*.telegram.org${add(o.imgSrc)}`,
    `font-src 'self'`,
    `connect-src 'self'${o.dev ? ' ws: wss:' : ''}${add(o.connectSrc)}`,
    ...(o.frameSrc?.length ? [`frame-src 'self'${add(o.frameSrc)}`] : []),
    `media-src 'self' blob:`,
    `object-src 'none'`, `base-uri 'none'`, `form-action 'self'`,
    `frame-ancestors https://web.telegram.org https://webk.telegram.org https://webz.telegram.org https://*.telegram.org`,
  ];
  if (o.reportUri) d.push(`report-uri ${o.reportUri}`);
  return d.join('; ');
}
