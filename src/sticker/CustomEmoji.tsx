'use client';
import { createContext, useContext, type ReactNode } from 'react';
import { Sticker, type StickerProps } from './Sticker';

export interface EmojiConfig { /** Base URL of the route that serves emoji files, e.g. `/api/emoji`. Default `/api/emoji`. */ base: string; /** Default sticker set short name. */ setName: string }
const Ctx = createContext<EmojiConfig>({ base: '/api/emoji', setName: 'RestrictedEmoji' });
export const EmojiProvider = ({ value, children }: { value: Partial<EmojiConfig>; children: ReactNode }) => {
  const parent = useContext(Ctx);
  return <Ctx.Provider value={{ ...parent, ...value }}>{children}</Ctx.Provider>;
};

export interface CustomEmojiProps extends Omit<StickerProps, 'src' | 'size'> { index: number; setName?: string; size?: StickerProps['size'] | 'inline' }
/**
 * Telegram custom emoji from a sticker set, by index. Files come from YOUR server route (see `fetchEmojiSet` in `/server`),
 * never from this package: the set's artwork belongs to its author.
 */
export function CustomEmoji({ index, setName, size = 'inline', ...rest }: CustomEmojiProps) {
  const cfg = useContext(Ctx);
  return <Sticker {...rest} size={size === 'inline' ? 's' : size} className={size === 'inline' ? 'tnu-emoji' : rest.className} src={`${cfg.base}/${encodeURIComponent(setName ?? cfg.setName)}/${index}`} label={rest.label ?? 'Emoji'} />;
}
