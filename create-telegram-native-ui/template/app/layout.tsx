import type { Metadata, Viewport } from 'next';
import { headers } from 'next/headers';
import { TelegramScript } from 'telegram-native-ui';
import 'telegram-native-ui/styles.css';
import './app.css';
import { Providers } from '@/components/Providers';

export const metadata: Metadata = { title: 'Telegram Mini App' };
export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', maximumScale: 1 };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const nonce = (await headers()).get('x-nonce') ?? undefined;
  return (
    <html lang="en">
      <head><TelegramScript nonce={nonce} /></head>
      <body><Providers>{children}</Providers></body>
    </html>
  );
}
