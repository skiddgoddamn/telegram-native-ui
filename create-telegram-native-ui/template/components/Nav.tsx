'use client';
import { usePathname, useRouter } from 'next/navigation';
import { TabBar } from 'telegram-native-ui';

const TABS = [
  { value: '/', label: 'Wallet', icon: 'wallet' as const },
  { value: '/chat', label: 'Chat', icon: 'chat' as const },
  { value: '/paywall', label: 'Pro', icon: 'star' as const },
  { value: '/settings', label: 'Settings', icon: 'settings' as const },
];

export function Nav() {
  const router = useRouter();
  const path = usePathname();
  return <TabBar value={TABS.some((t) => t.value === path) ? path : '/'} onChange={(v) => router.push(v)} options={TABS} />;
}
