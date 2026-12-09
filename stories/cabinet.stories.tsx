import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Alert, AppRoot, AppShell, Avatar, Button, Cell, CellIcon, ColorField, DateField, Drawer, IconButton, InlineEdit, List, Menu, ListboxSelect, MultiSelect, Page, PageHeader, Section, Sidebar } from '../src';
import { DataTable, StatCard, StatGrid } from '../src/data';

/** Retensy cabinet kit: shell, drawer, menu, fields, wide table. */
const meta: Meta = { title: 'Cabinet', parameters: { layout: 'fullscreen' } };
export default meta;
type S = StoryObj;

const NAV = [
  { title: 'Work', items: [{ value: 'dash', label: 'Dashboard', icon: 'home' as const }, { value: 'chats', label: 'Conversations', icon: 'chat' as const, badge: 12 }, { value: 'clients', label: 'Clients', icon: 'user' as const }] },
  { title: 'Account', items: [{ value: 'billing', label: 'Billing', icon: 'wallet' as const }, { value: 'settings', label: 'Settings', icon: 'settings' as const }] },
];
const WIDE_COLS = [
  { key: 'name', header: 'Client', sticky: true }, { key: 'plan', header: 'Plan' }, { key: 'status', header: 'Status' }, { key: 'channel', header: 'Channel' },
  { key: 'owner', header: 'Owner' }, { key: 'created', header: 'Created' }, { key: 'last', header: 'Last message' },
  { key: 'msgs', header: 'Messages', align: 'end' as const, sortValue: (r: { msgs: number }) => r.msgs },
  { key: 'ltv', header: 'LTV', align: 'end' as const }, { key: 'tags', header: 'Tags' }, { key: 'city', header: 'City' },
];
const WIDE_ROWS = Array.from({ length: 14 }, (_, i) => ({
  name: `Client ${i + 1}`, plan: ['Start', 'Pro', 'Team'][i % 3], status: ['Active', 'Paused'][i % 2], channel: 'Telegram', owner: 'Maria K.',
  created: `2026-1${i % 3}-0${(i % 8) + 1}`, last: `${i + 2} min ago`, msgs: 40 + i * 13, ltv: `$${120 + i * 17}`, tags: 'vip, b2b', city: 'Berlin',
}));

function Cabinet({ navOpen }: { navOpen?: boolean }) {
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
export const ShellScreen: S = { render: () => <Cabinet /> };
export const ShellDesktop: S = { render: () => <Cabinet /> };
export const ShellDrawerOpen: S = { render: () => <Cabinet navOpen /> };
export const TableWide: S = { render: () => <Page><DataTable caption="Clients" columns={WIDE_COLS} data={WIDE_ROWS} pageSize={8} maxHeight="360px" /></Page> };

export const DrawerScreen: S = {
  render: () => (
    <Page>
      <Drawer open onClose={() => {}} title="Client details" footer={<><Button variant="tinted">Cancel</Button><Button>Save</Button></>}>
        <List><Section header="Profile"><Cell subtitle="Pro plan">Client 3</Cell><Cell subtitle="Telegram">Channel</Cell></Section></List>
        <InlineEdit label="Note" value="Prefers evening calls" onSave={() => {}} />
      </Drawer>
    </Page>
  ),
};

export const MenuOpen: S = {
  render: () => (
    <Page>
      <div className="sb-pad">
        <Menu label="Row actions" defaultOpen trigger={(p) => <Button variant="tinted" {...p}>Actions</Button>}
          items={[{ label: 'Open', icon: 'chevron-right', onSelect() {} }, { label: 'Rename', icon: 'edit', onSelect() {} }, { label: 'Archive', onSelect() {}, disabled: true }, { divider: true }, { label: 'Delete', icon: 'trash', destructive: true, onSelect() {} }]} />
      </div>
    </Page>
  ),
};

const TAGS = [{ value: 'vip', label: 'VIP' }, { value: 'b2b', label: 'B2B' }, { value: 'new', label: 'New' }, { value: 'churn', label: 'At risk' }];
function Fields({ open }: { open?: boolean }) {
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
export const FieldsScreen: S = { render: () => <Fields /> };
export const MultiselectOpen: S = { render: () => <Fields open /> };

/** Brand overrides via AppRoot `theme` (button color, radius token) and the Avatar image fallback. */
export const ThemeOverrides: S = {
  render: (_, ctx) => (
    <Page>
      <AppRoot platform={ctx.globals.platform} scheme={ctx.globals.scheme} syncBars={false} theme={{ button_color: '#e11d48', accent_text_color: '#e11d48', '--tnu-radius': '2px' }}>
        <div className="sb-pad sb-stack">
          <Avatar name="Ann Lee" src="https://invalid.example/missing.png" size={56} />
          <Button>Brand button, 2px radius</Button>
          <Button variant="tinted">Tinted</Button>
          <MultiSelect label="Tags" options={TAGS} value={['vip']} onChange={() => {}} />
        </div>
      </AppRoot>
    </Page>
  ),
};

/* ---------- second batch: nav bar, banners, custom select, color, shell extras ---------- */
const PLANS = Array.from({ length: 9 }, (_, i) => ({ value: `p${i}`, label: ['Start', 'Pro', 'Team', 'Business', 'Scale', 'Agency', 'Partner', 'Enterprise', 'Custom'][i]!, description: i < 3 ? ['Up to 3 seats', 'Up to 15 seats', 'Up to 50 seats'][i] : undefined, icon: i === 1 ? ('star' as const) : undefined }));
const Dot = () => <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="12" r="3" fill="currentColor" /></svg>;

export const ChromeScreen: S = {
  render: () => (
    <Page>
      <PageHeader title="Clients" subtitle="14 total" back={{ label: 'Home', onClick() {} }} actions={<IconButton icon="plus" label="Add client" />} />
      <div className="sb-pad sb-stack">
        <Alert tone="info" title="Heads up">Imports run every night at 03:00.</Alert>
        <Alert tone="success" action={<Button variant="plain" size="m">View</Button>}>Campaign sent to 318 clients.</Alert>
        <Alert tone="warning" title="Limit almost reached" onDismiss={() => {}}>You have used 92% of your monthly messages.</Alert>
        <Alert tone="error" title="Payment failed" action={<Button variant="plain" size="m">Update card</Button>}>Your card was declined.</Alert>
      </div>
    </Page>
  ),
};

export const ListboxOpen: S = {
  render: () => (
    <Page><div className="sb-pad"><ListboxSelect label="Plan" options={PLANS} value="p1" onChange={() => {}} defaultOpen /></div></Page>
  ),
};

export const ExtrasFields: S = {
  render: () => {
    const [color, setColor] = useState('#e11d48');
    const [plan, setPlan] = useState('p2');
    return (
      <Page>
        <div className="sb-pad sb-stack">
          <ListboxSelect label="Plan" options={PLANS} value={plan} onChange={setPlan} hint="Billed monthly" />
          <ColorField label="Brand color" value={color} onChange={setColor} presets={['#e11d48', '#0a7ef8', '#16a34a', '#f59e0b', '#7c3aed']} />
          <ColorField label="Accent" value="#12" onChange={() => {}} />
          <List><Section header="Custom icon"><Cell before={<CellIcon name={<Dot />} tone="purple" />} chevron onClick={() => {}}>Your own SVG</Cell></Section></List>
        </div>
      </Page>
    );
  },
};

export const ShellExtras: S = {
  render: () => (
    <AppShell
      linkComponent={({ children, ...p }) => <a {...p} data-routed="1">{children}</a>}
      sidebar={
        <Sidebar value="inbox" header={<span>Retensy</span>}
          sections={[{ items: [{ value: 'inbox', label: 'Inbox', icon: <Dot />, dot: true }, { value: 'tasks', label: 'Tasks', icon: 'check', badge: 4 }, { value: 'docs', label: 'Docs', icon: 'copy', href: '#docs' }] }]}
          panel={<List><Section header="Recent chats"><Cell subtitle="2 min ago">Maria K.</Cell><Cell subtitle="1 h ago">Alex P.</Cell><Cell subtitle="Yesterday">Support</Cell></Section></List>} />
      }
      topbar={<PageHeader title="Inbox" actions={<IconButton icon="search" label="Search" />} />}>
      <div className="sb-cab"><Alert tone="info">The sidebar shows custom icons, a dot badge, a link component and a contextual panel.</Alert></div>
    </AppShell>
  ),
};

/** A host app's own button styling next to kit components: the kit reset has zero specificity, so the host look must survive (padding, background, border). */
export const HostStyles: S = {
  render: () => (
    <Page>
      <div className="sb-pad sb-stack">
        <button type="button" className="sb-hostbtn">Host button (own padding, background, border)</button>
        <Button>Kit button</Button>
        <Button variant="tinted">Kit tinted</Button>
        <button type="button" className="sb-hostbtn">Another host button</button>
      </div>
    </Page>
  ),
};
