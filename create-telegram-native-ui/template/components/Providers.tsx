'use client';
import { AppRoot } from 'telegram-native-ui';
import { mockTelegramEnv, registerWebApp, getWebApp } from 'telegram-native-ui/hooks';
import { EmojiProvider } from 'telegram-native-ui/sticker';
import { emojiConfig } from '@/lib/config';

// Browser preview / e2e: install a mock WebApp before any hook reads it (set NEXT_PUBLIC_MOCK=1). Never enabled in a real deployment.
if (typeof window !== 'undefined' && process.env.NEXT_PUBLIC_MOCK === '1' && !getWebApp()?.initData) {
  const scheme = new URLSearchParams(location.search).get('scheme') === 'dark' ? 'dark' : 'light';
  const platform = (new URLSearchParams(location.search).get('platform') as 'ios' | 'android' | null) ?? 'ios';
  registerWebApp(mockTelegramEnv({ platform, colorScheme: scheme }));
}

export function Providers({ children }: { children: React.ReactNode }) {
  return <AppRoot><EmojiProvider value={emojiConfig}>{children}</EmojiProvider></AppRoot>;
}
