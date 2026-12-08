/** Fetches animated stickers / custom emoji (.tgs) of a Telegram sticker set at runtime with YOUR bot token and caches them in memory. */
export interface EmojiPackOptions { botToken: string; fetch?: typeof fetch; ttlMs?: number; retries?: number; apiBase?: string }
interface SetInfo { stickers: { file_id: string; is_animated?: boolean }[]; fetchedAt: number }

const sets = new Map<string, SetInfo>();
const files = new Map<string, { bytes: Uint8Array; at: number }>();
const SET_RE = /^[A-Za-z0-9_]{1,64}$/;

async function tg<T>(o: EmojiPackOptions, method: string, params: Record<string, string>): Promise<T> {
  const f = o.fetch ?? fetch; const base = o.apiBase ?? 'https://api.telegram.org';
  let last: unknown;
  for (let i = 0; i <= (o.retries ?? 2); i++) {
    try {
      const r = await f(`${base}/bot${o.botToken}/${method}?${new URLSearchParams(params)}`);
      const j = (await r.json()) as { ok: boolean; result: T; description?: string };
      if (!j.ok) throw new Error(j.description ?? 'telegram error');
      return j.result;
    } catch (e) { last = e; await new Promise((res) => setTimeout(res, 300 * (i + 1))); }
  }
  throw last instanceof Error ? new Error(last.message.replace(o.botToken, '***')) : new Error('telegram request failed');
}

/** Returns the raw `.tgs` bytes for sticker `index` of `setName`. Throws on invalid set name or index. */
export async function getCustomEmojiPack(setName: string, index: number, o: EmojiPackOptions): Promise<Uint8Array> {
  if (!SET_RE.test(setName)) throw new Error('invalid set name');
  const ttl = o.ttlMs ?? 6 * 3600_000; const now = Date.now();
  let info = sets.get(setName);
  if (!info || now - info.fetchedAt > ttl) {
    const r = await tg<{ stickers: SetInfo['stickers'] }>(o, 'getStickerSet', { name: setName });
    info = { stickers: r.stickers, fetchedAt: now }; sets.set(setName, info);
  }
  const st = info.stickers[index];
  if (!st) throw new Error('index out of range');
  const key = `${setName}:${st.file_id}`; const hit = files.get(key);
  if (hit && now - hit.at < ttl) return hit.bytes;
  const file = await tg<{ file_path: string }>(o, 'getFile', { file_id: st.file_id });
  const res = await (o.fetch ?? fetch)(`${o.apiBase ?? 'https://api.telegram.org'}/file/bot${o.botToken}/${file.file_path}`);
  if (!res.ok) throw new Error(`file HTTP ${res.status}`);
  const bytes = new Uint8Array(await res.arrayBuffer()); files.set(key, { bytes, at: now });
  return bytes;
}

export function clearEmojiCache(): void { sets.clear(); files.clear(); }
