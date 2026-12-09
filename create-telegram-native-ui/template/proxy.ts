import { NextResponse, type NextRequest } from 'next/server';
import { buildCsp, generateNonce } from 'telegram-native-ui/server';

/** Per-request nonce CSP (Next 16 `proxy.ts`, formerly middleware). Next reads the nonce from the CSP request header and stamps its own scripts. */
export function proxy(req: NextRequest) {
  const nonce = generateNonce();
  const csp = buildCsp({ nonce, dev: process.env.NODE_ENV !== 'production' });
  const headers = new Headers(req.headers);
  headers.set('x-nonce', nonce);
  headers.set('content-security-policy', csp);
  const res = NextResponse.next({ request: { headers } });
  res.headers.set('content-security-policy', csp);
  res.headers.set('x-content-type-options', 'nosniff');
  res.headers.set('referrer-policy', 'no-referrer');
  return res;
}

export const config = { matcher: [{ source: '/((?!_next/static|_next/image|favicon.ico).*)', missing: [{ type: 'header', key: 'next-router-prefetch' }] }] };
