import { getCustomEmojiPack } from 'telegram-native-ui/server';
import { emojiConfig } from '@/lib/config';

/** Serves ONLY the configured set (no open proxy to arbitrary sticker sets); the bot token never leaves the server. */
export async function GET(_req: Request, ctx: { params: Promise<{ set: string; index: string }> }) {
  const { set, index } = await ctx.params;
  const token = process.env.BOT_TOKEN;
  if (!token) return new Response('BOT_TOKEN is not set', { status: 503 });
  if (set !== emojiConfig.setName || !/^\d{1,3}$/.test(index)) return new Response('not found', { status: 404 });
  try {
    const bytes = await getCustomEmojiPack(set, Number(index), { botToken: token });
    return new Response(bytes as BodyInit, { headers: { 'content-type': 'application/x-tgsticker', 'cache-control': 'public, max-age=86400, stale-while-revalidate=604800', 'x-content-type-options': 'nosniff' } });
  } catch { return new Response('not found', { status: 404 }); }
}
