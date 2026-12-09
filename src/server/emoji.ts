/** Fetches animated stickers / custom emoji (.tgs) of a Telegram sticker set at runtime with YOUR bot token and caches them in memory. */
export interface EmojiPackOptions { botToken: string; fetch?: typeof fetch; ttlMs?: number; retries?: number; apiBase?: string; timeoutMs?: number }
interface SetInfo { stickers: { file_id: string; is_animated?: boolean }[]; fetchedAt: number }

const sets = new Map<string, SetInfo>();
const files = new Map<string, { bytes: Uint8Array; at: number }>();
const SET_RE = /^[A-Za-z0-9_]{1,64}$/;
const FILE_PATH_RE = /^[A-Za-z0-9_-]+(\/[A-Za-z0-9_-]+)*\.[A-Za-z0-9]{1,8}$/; // no "..", no leading slash, no query
const MAX_SETS = 32, MAX_FILES = 256, MAX_FILE_BYTES = 1_000_000;
const inflight = new Map<string, Promise<Uint8Array>>();
/** Insert with a hard size cap (oldest entry out) so a caller iterating set names cannot grow memory without bound. */
function put<V>(m: Map<string, V>, k: string, v: V, max: number) { m.delete(k); m.set(k, v); if (m.size > max) m.delete(m.keys().next().value as string); }
class TelegramApiError extends Error { constructor(m: string, readonly retry: boolean) { super(m); } }
const redact = (o: EmojiPackOptions, m: string) => m.split(o.botToken).join('***');

async function tg<T>(o: EmojiPackOptions, method: string, params: Record<string, string>): Promise<T> {
  const f = o.fetch ?? fetch; const base = o.apiBase ?? 'https://api.telegram.org';
  let last: unknown;
  for (let i = 0; i <= (o.retries ?? 2); i++) {
    try {
      const r = await f(`${base}/bot${o.botToken}/${method}?${new URLSearchParams(params)}`, { signal: AbortSignal.timeout(o.timeoutMs ?? 8000) });
      const j = (await r.json()) as { ok: boolean; result: T; description?: string; error_code?: number };
      // 4xx other than 429 is a definitive answer (unknown set, bad file id): retrying only hammers Telegram.
      if (!j.ok) throw new TelegramApiError(j.description ?? 'telegram error', !j.error_code || j.error_code === 429 || j.error_code >= 500);
      return j.result;
    } catch (e) { last = e; if (e instanceof TelegramApiError && !e.retry) break; if (i < (o.retries ?? 2)) await new Promise((res) => setTimeout(res, 300 * (i + 1))); }
  }
  throw last instanceof Error ? new Error(redact(o, last.message)) : new Error('telegram request failed');
}

/** Returns the raw `.tgs` bytes for sticker `index` of `setName`. Throws on invalid set name or index. Bounded cache, deduped concurrent loads. */
export async function getCustomEmojiPack(setName: string, index: number, o: EmojiPackOptions): Promise<Uint8Array> {
  if (!SET_RE.test(setName)) throw new Error('invalid set name');
  if (!Number.isInteger(index) || index < 0) throw new Error('index out of range');
  const ttl = o.ttlMs ?? 6 * 3600_000; const now = Date.now();
  let info = sets.get(setName);
  if (!info || now - info.fetchedAt > ttl) {
    const r = await tg<{ stickers: SetInfo['stickers'] }>(o, 'getStickerSet', { name: setName });
    info = { stickers: r.stickers, fetchedAt: now }; put(sets, setName, info, MAX_SETS);
  }
  const st = info.stickers[index];
  if (!st) throw new Error('index out of range');
  const key = `${setName}:${st.file_id}`; const hit = files.get(key);
  if (hit && now - hit.at < ttl) return hit.bytes;
  const pending = inflight.get(key); if (pending) return pending;
  const load = (async () => {
    const file = await tg<{ file_path: string }>(o, 'getFile', { file_id: st.file_id });
    if (!FILE_PATH_RE.test(file.file_path)) throw new Error('unexpected file path');
    const res = await (o.fetch ?? fetch)(`${o.apiBase ?? 'https://api.telegram.org'}/file/bot${o.botToken}/${file.file_path}`, { signal: AbortSignal.timeout(o.timeoutMs ?? 8000) }).catch((e: unknown) => { throw new Error(redact(o, e instanceof Error ? e.message : 'fetch failed')); });
    if (!res.ok) throw new Error(`file HTTP ${res.status}`);
    const bytes = new Uint8Array(await res.arrayBuffer());
    if (bytes.length > MAX_FILE_BYTES) throw new Error('file too large');
    put(files, key, { bytes, at: Date.now() }, MAX_FILES);
    return bytes;
  })().finally(() => inflight.delete(key));
  inflight.set(key, load);
  return load;
}

export function clearEmojiCache(): void { sets.clear(); files.clear(); inflight.clear(); }
