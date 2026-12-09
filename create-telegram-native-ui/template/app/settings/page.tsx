'use client';
import { useState } from 'react';
import { Avatar, Cell, List, Page, Section, Switch } from 'telegram-native-ui';
import { useInitData, useTelegram, useHaptics } from 'telegram-native-ui/hooks';
import { Nav } from '@/components/Nav';

export default function Settings() {
  const tg = useTelegram();
  const { raw } = useInitData();
  const haptics = useHaptics();
  const [push, setPush] = useState(true);
  const [status, setStatus] = useState('');
  const verify = async () => {
    const r = await fetch('/api/auth', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ initData: raw }) });
    setStatus(r.ok ? 'verified' : `rejected (${r.status})`);
    haptics.notify(r.ok ? 'success' : 'error');
  };
  return (
    <Page>
      <List>
        <Section><Cell before={<Avatar name={tg.user?.first_name ?? 'Guest'} size={56} />} subtitle={tg.user?.username ? `@${tg.user.username}` : 'Not in Telegram'}>{tg.user?.first_name ?? 'Guest'}</Cell></Section>
        <Section header="Preferences"><Cell after={<Switch checked={push} onChange={setPush} label="Notifications" />}>Notifications</Cell></Section>
        <Section header="Security" footer="initData is validated on the server with your bot token."><Cell onClick={verify} after={status} data-testid="verify">Verify session</Cell></Section>
      </List>
      <Nav />
    </Page>
  );
}
