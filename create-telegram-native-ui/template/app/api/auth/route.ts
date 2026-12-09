import { NextResponse } from 'next/server';
import { validateInitData } from 'telegram-native-ui/server';
import { botToken } from '@/lib/env';

/** POST { initData } -> 200 { user } when the HMAC and auth_date check out. Issue your own session here. */
export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as { initData?: unknown } | null;
  if (!body || typeof body.initData !== 'string' || body.initData.length > 4096) return NextResponse.json({ error: 'bad_request' }, { status: 400 });
  let token: string;
  try { token = botToken(); } catch { return NextResponse.json({ error: 'server_misconfigured' }, { status: 500 }); }
  const r = validateInitData(body.initData, token, { maxAgeSeconds: 3600 });
  if (!r.ok) return NextResponse.json({ error: r.reason }, { status: 401 });
  return NextResponse.json({ user: r.user ?? null });
}
