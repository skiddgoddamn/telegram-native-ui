'use client';
import { ActionButtonsRow, AssetRow, BalanceHeader, List, Page, Section, TransactionRow, useToast } from 'telegram-native-ui';
import { Nav } from '@/components/Nav';

export default function WalletHome() {
  const toast = useToast();
  const soon = (what: string) => () => toast.show({ text: `${what}: wire this to your backend`, icon: 'info' });
  return (
    <Page>
      <BalanceHeader label="Total balance" amount="12,480.52" currency="USD" change={{ value: '2.4% today', positive: true }} />
      <ActionButtonsRow actions={[
        { icon: 'send', label: 'Send', onClick: soon('Send') }, { icon: 'receive', label: 'Receive', onClick: soon('Receive') },
        { icon: 'swap', label: 'Swap', onClick: soon('Swap') }, { icon: 'plus', label: 'Buy', onClick: soon('Buy') },
      ]} />
      <List>
        <Section header="Assets">
          <AssetRow name="Toncoin" symbol="TON" amount="1,204.5" fiat="$3,251.15" change={{ value: '3.1%', positive: true }} />
          <AssetRow name="Tether" symbol="USDT" amount="8,000.00" fiat="$8,000.00" />
        </Section>
        <Section header="Recent">
          <TransactionRow title="Received" subtitle="Alex" amount="120 USDT" positive />
          <TransactionRow title="Sent" subtitle="Maria" amount="45 TON" status="pending" />
        </Section>
      </List>
      <Nav />
    </Page>
  );
}
