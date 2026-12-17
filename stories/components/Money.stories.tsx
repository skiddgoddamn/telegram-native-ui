import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Avatar, BalanceCard, BalanceHeader, Button, EarnRow, Icon, Modal, Page, Section, SegmentedControl, TopUpGrid, TransactionDetail, TransactionRow } from '../../src';

const meta = {
  title: 'Components/Money',
  component: BalanceHeader,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen', docs: { description: { component: 'Balance card plus the money buttons: stars, premium (blue-teal gradient) and the shine sweep, all via className on Button.' } } },
  args: { label: 'Balance', amount: '1 250', currency: 'Stars', fiat: '$19.99' },
} satisfies Meta<typeof BalanceHeader>;
export default meta;
type S = StoryObj<typeof meta>;

const TXS = [
  { id: 1, name: 'Anna', kind: 'Incoming', date: 'Dec 17, 2026, 04:08', amount: '36.94 GRAM', positive: true as const },
  { id: 2, name: 'Alex', kind: 'Outgoing', date: 'Dec 16, 2026, 21:40', amount: '8.5 GRAM', positive: false as const },
  { id: 3, name: 'Premium', kind: 'Subscription', date: 'Dec 12, 2026, 10:02', amount: '4.99 GRAM', positive: false as const },
];
const PLANS = [
  { id: '50', title: '50 Stars', price: '$0.99', icon: <Icon name="star" size={28} /> },
  { id: '500', title: '500 Stars', price: '$9.99', icon: <Icon name="star" size={28} />, badge: 'Popular' },
  { id: '1000', title: '1 000 Stars', price: '$19.99', icon: <Icon name="star" size={28} /> },
  { id: '2500', title: '2 500 Stars', price: '$49.99', icon: <Icon name="star" size={28} /> },
];
const Detail = () => <TransactionDetail media={<Icon name="gift" size={44} />} title="Gift #61486" amount={'\u22128.5 GRAM'} fiat="$6.23" note="Bought for 8.5 GRAM" rows={[{ label: 'Fee', value: '0.000472 GRAM' }, { label: 'Date', value: 'Dec 17, 2026, 02:24' }]} />;

export const Balance: S = {
  render: () => {
    const [tab, setTab] = useState('tx');
    const [open, setOpen] = useState<number | null>(null);
    return (
      <Page>
        <div style={{ width: '100%', maxWidth: 440, margin: '0 auto' }}>
        <BalanceCard label="Balance" amount="36.94" currency="GRAM" fiat="$27.07" actions={<><Button stretched>Add Funds</Button><Button stretched>Send</Button></>} />
        <EarnRow icon="bolt" title="Earn ~15.1% per year" subtitle="Withdraw any time" onClick={() => {}} />
        <div style={{ padding: '0 16px 12px' }}><SegmentedControl label="Section" value={tab} onChange={setTab} options={[{ value: 'tx', label: 'Transactions' }, { value: 'col', label: 'Collectibles' }]} /></div>
        <div style={{ padding: '0 16px' }}><Section>
          {TXS.map((t) => <TransactionRow key={t.id} avatar={<Avatar name={t.name} size={36} />} title={t.name} subtitle={t.kind} date={t.date} amount={t.amount} positive={t.positive || false} onClick={() => setOpen(t.id)} />)}
        </Section></div>
        </div>
        <Modal open={open !== null} onClose={() => setOpen(null)} title="Transaction"><Detail /></Modal>
      </Page>
    );
  },
};
export const Header: S = { render: (args) => <div className="sb-pad"><BalanceHeader {...args} /></div> };
export const TopUp: S = {
  render: () => {
    const [v, setV] = useState('500');
    return <Page><div style={{ width: '100%', maxWidth: 440, margin: '0 auto' }}><TopUpGrid label="Top up amount" options={PLANS} value={v} onSelect={setV} /></div></Page>;
  },
};
export const TransactionModal: S = {
  render: () => <Page><Modal open onClose={() => {}} title="Transaction"><Detail /></Modal></Page>,
};
export const Buttons: S = {
  render: () => (
    <div className="sb-pad" style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 360 }}>
      <Button className="tnu-btn--stars tnu-btn--shine" stretched>Top up</Button>
      <Button className="tnu-btn--premium tnu-btn--shine" stretched>Go premium</Button>
    </div>
  ),
};
