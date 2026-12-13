import { useState } from 'react';
import { AppShell, Avatar, Cell, IconButton, InlineEdit, Menu, MultiSelect, Page, DateField, Sidebar } from '../src';
import { DataTable, StatCard, StatGrid } from '../src/data';

/** Shared demo data and small demo components for the cabinet-style stories. Not a story file. */
export const NAV = [
  { title: 'Work', items: [{ value: 'dash', label: 'Dashboard', icon: 'home' as const }, { value: 'chats', label: 'Conversations', icon: 'chat' as const, badge: 12 }, { value: 'clients', label: 'Clients', icon: 'user' as const }] },
  { title: 'Account', items: [{ value: 'billing', label: 'Billing', icon: 'wallet' as const }, { value: 'settings', label: 'Settings', icon: 'settings' as const }] },
];
export const WIDE_COLS = [
  { key: 'name', header: 'Client', sticky: true }, { key: 'plan', header: 'Plan' }, { key: 'status', header: 'Status' }, { key: 'channel', header: 'Channel' },
  { key: 'owner', header: 'Owner' }, { key: 'created', header: 'Created' }, { key: 'last', header: 'Last message' },
  { key: 'msgs', header: 'Messages', align: 'end' as const, sortValue: (r: { msgs: number }) => r.msgs },
  { key: 'ltv', header: 'LTV', align: 'end' as const }, { key: 'tags', header: 'Tags' }, { key: 'city', header: 'City' },
];
export const WIDE_ROWS = Array.from({ length: 14 }, (_, i) => ({
  name: `Client ${i + 1}`, plan: ['Start', 'Pro', 'Team'][i % 3], status: ['Active', 'Paused'][i % 2], channel: 'Telegram', owner: 'Maria K.',
  created: `2026-1${i % 3}-0${(i % 8) + 1}`, last: `${i + 2} min ago`, msgs: 40 + i * 13, ltv: `$${120 + i * 17}`, tags: 'vip, b2b', city: 'Berlin',
}));
export const ORDER_ROWS = Array.from({ length: 4 }, (_, i) => ({ id: i + 1, client: `Client ${i + 1}`, plan: ['Start', 'Pro'][i % 2], total: `$${40 + i * 25}` }));
export const CLIENT_ROWS = Array.from({ length: 4 }, (_, i) => ({ id: i + 1, name: `Client ${i + 1}`, email: `client${i + 1}@example.com`, total: `$${40 + i * 25}` }));
export const TAGS = [{ value: 'vip', label: 'VIP' }, { value: 'b2b', label: 'B2B' }, { value: 'new', label: 'New' }, { value: 'churn', label: 'At risk' }];
export const REGIONS = [
  { value: 'eu', label: 'Europe', children: [{ value: 'de', label: 'Germany', children: [{ value: 'ber', label: 'Berlin' }, { value: 'muc', label: 'Munich' }] }, { value: 'fr', label: 'France' }] },
  { value: 'as', label: 'Asia' }, { value: 'af', label: 'Africa' }, { value: 'oc', label: 'Oceania' }, { value: 'na', label: 'North America' },
];
export const PLANS = Array.from({ length: 9 }, (_, i) => ({ value: `p${i}`, label: ['Start', 'Pro', 'Team', 'Business', 'Scale', 'Agency', 'Partner', 'Enterprise', 'Custom'][i]!, description: i < 3 ? ['Up to 3 seats', 'Up to 15 seats', 'Up to 50 seats'][i] : undefined, icon: i === 1 ? ('star' as const) : undefined }));
export const Dot = () => <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="12" r="3" fill="currentColor" /></svg>;
export const Art = () => (
  <svg width="140" height="96" viewBox="0 0 140 96" aria-hidden="true"><rect x="10" y="14" width="120" height="68" rx="12" fill="none" stroke="currentColor" strokeWidth="2.5" opacity=".5" /><circle cx="46" cy="48" r="12" fill="currentColor" opacity=".35" /><path d="M66 40h44M66 56h28" stroke="currentColor" strokeWidth="4" strokeLinecap="round" opacity=".5" /></svg>
);

export function Cabinet({ navOpen }: { navOpen?: boolean }) {
  const [nav, setNav] = useState('dash');
  const [name, setName] = useState('Spring campaign');
  return (
    <AppShell
      defaultNavOpen={navOpen}
      sidebar={<Sidebar value={nav} onChange={setNav} sections={NAV} header={<><Avatar name="Retensy" size={28} /><span>Retensy</span></>} footer={<Cell before={<Avatar name="Ann Lee" size={28} />} subtitle="Owner">Ann Lee</Cell>} />}
      topbar={
        <>
          <h1 className="sb-h1">Dashboard</h1>
          <Menu label="Page actions" align="end" trigger={(p) => <IconButton icon="more" label="More actions" {...p} />}
            items={[{ label: 'Export CSV', icon: 'share', onSelect() {} }, { label: 'Duplicate', icon: 'copy', onSelect() {} }, { divider: true }, { label: 'Delete', icon: 'trash', destructive: true, onSelect() {} }]} />
        </>
      }>
      <div className="sb-cab">
        <InlineEdit label="Campaign name" value={name} onSave={setName} />
        <StatGrid><StatCard label="Messages" value="12,480" delta={4.2} /><StatCard label="Active clients" value="318" delta={-1.1} /></StatGrid>
        <DataTable caption="Clients" columns={WIDE_COLS} data={WIDE_ROWS} pageSize={6} maxHeight="320px" />
      </div>
    </AppShell>
  );
}

export function Fields({ open }: { open?: boolean }) {
  const [tags, setTags] = useState(['vip', 'new']);
  const [date, setDate] = useState('2026-12-09');
  return (
    <Page>
      <div className="sb-pad sb-stack">
        <DateField label="Follow-up date" value={date} onChange={setDate} hint="Reminder is sent that morning" />
        <MultiSelect label="Tags" options={TAGS} value={tags} onChange={setTags} placeholder="Add tag" defaultOpen={open} />
        <InlineEdit label="Project name" value="Spring campaign" onSave={() => {}} />
        <InlineEdit label="Owner" value="Maria" onSave={() => {}} defaultEditing validate={(v) => (v ? undefined : 'Required')} />
      </div>
    </Page>
  );
}
