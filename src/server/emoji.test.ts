import { describe, it, expect, beforeEach, vi } from 'vitest';
import { getCustomEmojiPack, clearEmojiCache } from './emoji';

const json = (v: unknown) => new Response(JSON.stringify(v));
function fakeFetch() {
  return vi.fn(async (url: string | URL | Request) => {
    const u = String(url);
    if (u.includes('getStickerSet')) return json({ ok: true, result: { stickers: [{ file_id: 'A' }, { file_id: 'B' }] } });
    if (u.includes('getFile')) return json({ ok: true, result: { file_path: 'stickers/a.tgs' } });
    return new Response(new Uint8Array([1, 2, 3]));
  }) as unknown as typeof fetch & ReturnType<typeof vi.fn>;
}
beforeEach(clearEmojiCache);

describe('getCustomEmojiPack', () => {
  it('fetches and caches bytes', async () => {
    const f = fakeFetch();
    const a = await getCustomEmojiPack('RestrictedEmoji', 0, { botToken: 't', fetch: f });
    expect([...a]).toEqual([1, 2, 3]);
    const n = (f as unknown as ReturnType<typeof vi.fn>).mock.calls.length;
    await getCustomEmojiPack('RestrictedEmoji', 0, { botToken: 't', fetch: f });
    expect((f as unknown as ReturnType<typeof vi.fn>).mock.calls.length).toBe(n);
  });
  it('rejects bad set names and indexes', async () => {
    const f = fakeFetch();
    await expect(getCustomEmojiPack('../x', 0, { botToken: 't', fetch: f })).rejects.toThrow('invalid set name');
    await expect(getCustomEmojiPack('ok', 9, { botToken: 't', fetch: f })).rejects.toThrow('out of range');
  });
  it('never leaks the token in errors', async () => {
    const f = (async () => { throw new Error('boom SECRET-TOKEN'); }) as unknown as typeof fetch;
    await expect(getCustomEmojiPack('ok', 0, { botToken: 'SECRET-TOKEN', fetch: f, retries: 0 })).rejects.not.toThrow(/SECRET-TOKEN/);
  });
});
