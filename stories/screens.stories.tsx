/// <reference types="vite/client" />
import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  ActionButtonsRow, ActionSheet, AmountInput, AssetRow, Avatar, BalanceHeader, BottomSheet, Button, Cell, ChatBubble, ChatList, Composer, ConfirmScreen,
  DateDivider, EmptyState, ErrorState, IconButton, Input, List, Onboarding, Page, Paywall, PermissionPrompt, ResultScreen, Section, SegmentedControl,
  Skeleton, Switch, TabBar, Tabs, TransactionRow, TypingIndicator, VoiceMessage, Badge, Modal, CellIcon, Checkbox,
} from '../src';
import { usePopup } from '../src/hooks';
import { Sticker, pulseSample, successSample } from '../src/sticker';
import { AreaChart, DataTable, Funnel, MasterDetail, Sparkline, StatCard, StatGrid } from '../src/data';

const meta: Meta = { title: 'Screens', parameters: { layout: 'fullscreen' } };
export default meta;
type S = StoryObj;

function Wallet() {
  const [tab, setTab] = useState('home');
  const [range, setRange] = useState('1d');
  return (
    <Page>
      <BalanceHeader label="Total balance" amount="12,480.52" currency="USD" change={{ value: '2.4% today', positive: true }} />
      <ActionButtonsRow actions={[{ icon: 'send', label: 'Send', onClick() {} }, { icon: 'receive', label: 'Receive', onClick() {} }, { icon: 'swap', label: 'Swap', onClick() {} }, { icon: 'plus', label: 'Buy', onClick() {} }]} />
      <List>
        <SegmentedControl label="Range" value={range} onChange={setRange} options={[{ value: '1d', label: '1D' }, { value: '1w', label: '1W' }, { value: '1m', label: '1M' }]} />
        <Section header="Assets">
          <AssetRow name="Toncoin" symbol="TON" amount="1,204.5" fiat="$3,251.15" change={{ value: '3.1%', positive: true }} />
          <AssetRow name="Tether" symbol="USDT" amount="8,000.00" fiat="$8,000.00" />
          <AssetRow name="Bitcoin" symbol="BTC" amount="0.0142" fiat="$1,229.37" change={{ value: '1.2%', positive: false }} />
        </Section>
        <Section header="Recent">
          <TransactionRow title="Received" subtitle="Alex" amount="120 USDT" positive />
          <TransactionRow title="Sent" subtitle="Maria" amount="45 TON" status="pending" />
        </Section>
      </List>
      <TabBar value={tab} onChange={setTab} options={[{ value: 'home', label: 'Wallet', icon: 'wallet' }, { value: 'chat', label: 'Chats', icon: 'chat', badge: 3 }, { value: 'me', label: 'Profile', icon: 'user' }]} />
    </Page>
  );
}
export const WalletHome: S = { render: () => <Wallet /> };

function Chat() {
  const [msgs, setMsgs] = useState<{ d: 'in' | 'out'; t: string; time: string; s?: 'read' | 'sent' }[]>([
    { d: 'in', t: 'Hey! Can you send the report?', time: '10:21' },
    { d: 'out', t: 'Sure, one second.', time: '10:22', s: 'read' },
    { d: 'out', t: 'Attached below. Let me know what you think about the numbers.', time: '10:22', s: 'sent' },
  ]);
  return (
    <div className="sb-chat">
      <ChatList wallpaper>
        <DateDivider>Today</DateDivider>
        {msgs.map((m, i) => <ChatBubble key={i} direction={m.d} text={m.t} time={m.time} status={m.s} tail={i === msgs.length - 1 || msgs[i + 1]?.d !== m.d} joined={i > 0 && msgs[i - 1]?.d === m.d} />)}
        <ChatBubble direction="in" time="10:24"><VoiceMessage durationMs={14000} unread /></ChatBubble>
        <TypingIndicator />
      </ChatList>
      <Composer onSend={(t) => setMsgs((m) => [...m, { d: 'out', t, time: '10:25', s: 'sent' }])} onAttach={() => {}} onEmoji={() => {}} onVoice={() => {}} />
    </div>
  );
}
export const ChatScreen: S = { render: () => <Chat /> };

function Settings() {
  const [a, setA] = useState(true); const [b, setB] = useState(false); const [theme, setTheme] = useState('auto');
  const popup = usePopup(); // native Telegram popups first; Modal / ActionSheet are only fallbacks for custom content
  return (
    <Page>
      <List>
        <Section><Cell before={<Avatar name="Alex Morgan" size={56} />} subtitle="@alex" chevron onClick={() => {}}>Alex Morgan</Cell></Section>
        <Section header="Preferences" footer="Notifications are sent by the bot.">
          <Cell before={<CellIcon name="bell" tone="red" />} after={<Switch checked={a} onChange={setA} label="Notifications" />}>Notifications</Cell>
          <Cell before={<CellIcon name="fingerprint" tone="green" />} after={<Switch checked={b} onChange={setB} label="Biometrics" />}>Biometrics</Cell>
          <Cell before={<CellIcon name="chat" tone="blue" />} after="English" chevron onClick={() => { void popup.show({ title: 'Language', message: 'Choose a language', buttons: [{ id: 'en', text: 'English' }, { id: 'ru', text: 'Русский' }, { type: 'cancel' }] }); }}>Language</Cell>
        </Section>
        <Section header="Appearance">
          {[['auto', 'Automatic'], ['light', 'Light'], ['dark', 'Dark']].map(([v, l]) => <Cell key={v} after={<Checkbox type="radio" checked={theme === v} onChange={() => setTheme(v!)} label={l!} />}>{l}</Cell>)}
        </Section>
        <Section header="Account">
          <Cell before={<CellIcon name="settings" tone="gray" />} after={<Badge count={2} />} chevron onClick={() => {}}>Devices</Cell>
          <Cell destructive onClick={() => { void popup.confirm('Log out of this account?'); }}>Log out</Cell>
        </Section>
        <Section header="Profile" padded>
          <Input label="Display name" placeholder="Your name" defaultValue="Alex" />
          <Input label="Email" error="Enter a valid email" defaultValue="alex@" />
        </Section>
      </List>
    </Page>
  );
}
export const SettingsScreen: S = { render: () => <Settings /> };

export const PaywallScreen: S = { render: () => (
  <Page><Paywall title="Go Pro" subtitle="Unlimited everything, priority support." media={<Sticker src={pulseSample} size="l" />} defaultTier="y"
    tiers={[{ id: 'm', title: 'Monthly', stars: 250, period: 'per month', perks: ['All features'] }, { id: 'y', title: 'Yearly', stars: 2000, period: 'per year', badge: 'Best value', savings: 'Save 33%', perks: ['All features', 'Priority'] }]}
    getInvoiceLink={async () => 'https://t.me/$demo'} legal="Payments via Telegram Stars." /></Page>
) };

export const OnboardingScreen: S = { render: () => (
  <Onboarding steps={[{ title: 'Native feel', description: 'Looks and behaves like Telegram itself.', media: <Sticker src={pulseSample} size="xl" /> }, { title: 'Safe by default', description: 'Strict CSP and server-side initData checks.' }, { title: 'Ready' }]} onFinish={() => {}} />
) };

function Send() {
  const [v, setV] = useState('250'); const [c, setC] = useState('USDT');
  return (
    <Page><AmountInput value={v} onChange={setV} currency={c} currencies={['USDT', 'TON']} onCurrencyChange={setC} max={8000} helper="Available: 8,000 USDT" />
      <ConfirmScreen title="You send" amount="250" currency="USDT" rows={[{ label: 'To', value: 'UQ…a9f2' }, { label: 'Network fee', value: '0.02 TON' }, { label: 'Total', value: '250.02' }]} onConfirm={() => {}} onCancel={() => {}} /></Page>
  );
}
export const SendScreen: S = { render: () => <Send /> };

export const ResultSuccess: S = { render: () => <Page><ResultScreen status="success" title="Sent" description="250 USDT is on its way." primary={<Button size="l" stretched>Done</Button>} secondary={<Button size="l" stretched variant="plain">View transaction</Button>} /></Page> };
export const ResultError: S = { render: () => <Page><ResultScreen status="error" title="Payment failed" description="Nothing was charged. Try again." primary={<Button size="l" stretched>Retry</Button>} /></Page> };

export const States: S = { render: () => (
  <Page><List>
    <Section header="Loading"><Cell before={<Skeleton variant="circle" />}><Skeleton /></Cell><Cell before={<Skeleton variant="circle" />}><Skeleton /></Cell></Section>
    <EmptyState icon="gift" title="No gifts yet" description="Gifts you receive will show up here." action={<Button size="l" stretched>Send a gift</Button>} />
    <ErrorState title="Something went wrong" description="Check your connection and try again." action={<Button size="l" stretched variant="tinted">Retry</Button>} />
    <PermissionPrompt title="Enable biometrics" description="Confirm payments with Face ID." onAllow={() => {}} onSkip={() => {}} />
  </List></Page>
) };

/** The bottom sheet is custom content. Plain confirm/alert/choice goes through Telegram's native popup (usePopup); Modal and ActionSheet below are the fallbacks. */
function Sheets() {
  const [s, setS] = useState(true); const [m, setM] = useState(false); const [as, setAs] = useState(false);
  const popup = usePopup();
  return (
    <Page><List><Button onClick={() => setS(true)}>Open sheet</Button>
      <Button variant="tinted" onClick={() => { void popup.confirm('Delete this chat?'); }}>Native confirm</Button>
      <Button variant="plain" onClick={() => setM(true)}>Modal (fallback)</Button><Button variant="plain" onClick={() => setAs(true)}>Action sheet (fallback)</Button>
      <Tabs label="t" value="a" onChange={() => {}} options={[{ value: 'a', label: 'All' }, { value: 'b', label: 'Incoming' }, { value: 'c', label: 'Outgoing' }]} />
      <IconButton icon="settings" label="Settings" variant="tinted" /></List>
      <BottomSheet open={s} onClose={() => setS(false)} title="Receive" snapPoints={[0.5, 0.9]}>
        <List><Section><Cell subtitle="UQ…a9f2" after={<IconButton icon="copy" label="Copy" />}>Your address</Cell></Section><Button size="l" stretched onClick={() => setS(false)}>Share</Button></List>
      </BottomSheet>
      <Modal open={m} onClose={() => setM(false)} title="Delete chat?" actions={<><Button variant="plain" onClick={() => setM(false)}>Cancel</Button><Button variant="danger" onClick={() => setM(false)}>Delete</Button></>}>This cannot be undone.</Modal>
      <ActionSheet open={as} onClose={() => setAs(false)} title="Language" actions={[{ label: 'English', onClick() {} }, { label: 'Русский', onClick() {} }, { label: 'Delete', destructive: true, icon: 'trash', onClick() {} }]} />
    </Page>
  );
}
export const SheetsScreen: S = { render: () => <Sheets /> };

const REV = [4, 6, 5, 9, 8, 12, 11, 15, 14, 18].map((v, i) => ({ day: `D${i + 1}`, revenue: v * 100, refunds: v * 12 }));
const ROWS = [
  { name: 'Alex', plan: 'Pro', spend: 1200 }, { name: 'Maria', plan: 'Free', spend: 0 }, { name: 'Ivan', plan: 'Pro', spend: 840 },
  { name: 'Dana', plan: 'Team', spend: 3100 }, { name: 'Oleg', plan: 'Free', spend: 15 },
];
function Dashboard() {
  const [sel, setSel] = useState<string | null>(null);
  return (
    <Page>
      <List>
        <StatGrid>
          <StatCard label="Revenue" value="12.4k USD" delta={8.2} hint="7 days" />
          <StatCard label="Users" value="3,482" delta={-1.4} hint="7 days" />
          <StatCard label="Conversion" value="4.1%" hint="vs 3.8%" />
          <StatCard label="Sessions" value="" loading />
        </StatGrid>
        <Section header="Trend"><Sparkline data={[3, 5, 4, 8, 7, 11, 10, 14]} label="Weekly trend" /></Section>
        <AreaChart label="Revenue and refunds" data={REV} xKey="day" series={[{ key: 'revenue', label: 'Revenue' }, { key: 'refunds', label: 'Refunds' }]} />
        <Funnel steps={[{ label: 'Visited', value: 1000 }, { label: 'Signed up', value: 420 }, { label: 'Paid', value: 96 }]} />
        <DataTable caption="Customers" data={ROWS} pageSize={3} onRowClick={(r) => setSel(String(r.name))} columns={[
          { key: 'name', header: 'Name', sortable: true },
          { key: 'plan', header: 'Plan', sortable: true, render: (r) => <Badge tone={r.plan === 'Free' ? 'muted' : 'accent'}>{String(r.plan)}</Badge> },
          { key: 'spend', header: 'Spend', align: 'end', sortValue: (r) => Number(r.spend), render: (r) => `${r.spend} USD` },
        ]} />
        <MasterDetail list={<List><Cell onClick={() => setSel('Alex')}>Alex</Cell><Cell onClick={() => setSel('Maria')}>Maria</Cell></List>} detail={sel ? <Cell subtitle="Pro plan" after={<Button variant="plain" onClick={() => setSel(null)}>Close</Button>}>{sel}</Cell> : undefined} />
      </List>
    </Page>
  );
}
export const DashboardScreen: S = { render: () => <Dashboard /> };

declare const __EMOJI_FETCHED__: boolean;
/** Uses the third-party RestrictedEmoji set only when `scripts/fetch-emoji.mjs` ran (art is never committed); otherwise the kit's own MIT sample animations. */
export const EmojiPack: S = { render: () => (
  <Page><List><Section header={__EMOJI_FETCHED__ ? 'RestrictedEmoji (fetched)' : 'Sample animations (RestrictedEmoji not fetched)'}>
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <Cell key={i} before={<Sticker src={__EMOJI_FETCHED__ ? `${import.meta.env.BASE_URL}RestrictedEmoji/${i}.tgs` : i % 2 ? successSample : pulseSample} size="m" />}>Emoji {i}</Cell>)}
  </Section></List></Page>
) };

export const ChartBars: S = {
  render: () => {
    const data = Array.from({ length: 14 }, (_, i) => ({ d: `${i + 1}.`, rev: i % 5 === 0 ? 0 : 40 + ((i * 37) % 90), ads: 12 + ((i * 11) % 20) }));
    return (
      <Page>
        <AreaChart label="Daily revenue (bars) and ad spend (smooth line)" data={data} xKey="d" series={[{ key: 'rev', label: 'Revenue', kind: 'bar' }, { key: 'ads', label: 'Ads', smooth: true, fill: false }]} />
      </Page>
    );
  },
};

export const DashboardGaps: S = {
  render: () => {
    const [period, setPeriod] = useState('day');
    const data = [{ d: 'Mon', rev: 120, ads: 20 }, { d: 'Tue', rev: 180, ads: 35 }, { d: 'Wed', rev: 150, ads: 30 }, { d: 'Thu', rev: 240, ads: 41 }];
    return (
      <Page>
        <StatGrid>
          <StatCard label="Revenue" value="240k" info={<span aria-label="What is this?">?</span>} delta={4.2} />
        </StatGrid>
        <AreaChart label="Revenue and ads" data={data} xKey="d" series={[{ key: 'rev', label: 'Revenue' }, { key: 'ads', label: 'Ads', axis: 'right', fill: false }]} periods={[{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }]} period={period} onPeriodChange={setPeriod} />
        <Funnel steps={[{ label: 'Leads', value: 100 }, { label: 'Qualified', value: 60, conversion: '60% of leads', note: 'avg 2 d' }]} />
        <DataTable caption="Managers" data={[{ id: 1, n: 'Anna' }, { id: 2, n: 'Ivan' }]} columns={[{ key: 'n', header: 'Name' }]} rowKey={(r) => String(r.id)} rowActive={(r) => r.id === 1} onRowClick={() => {}} />
      </Page>
    );
  },
};
