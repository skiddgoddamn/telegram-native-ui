import { useEffect, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Alert, AppRoot, AppShell, Avatar, Button, Cell, CellIcon, ColorField, DateField, Drawer, IconButton, InlineEdit, List, Menu, ListboxSelect, MultiSelect, Page, PageHeader, Placeholder, SegmentedControl, Section, Sidebar, Skeleton, Switch, Tabs, dialog, Accordion, Badge, ChatBubble, ChatList, Checkbox, Composer, Input, Modal, Pager, ProgressBar, Slider, Stepper, Textarea, toast, Tooltip, JumpButton, Select, SearchBar } from '../src';
import { QrCode } from '../src/qr';
import { SkeletonCards, SkeletonList, SkeletonTable } from '../src';
import { Card, Chip, ChipGroup, ChoiceCard, FilePicker, ToggleChip } from '../src';
import { DataTable, KanbanBoard, Sparkline, StatCard, StatGrid } from '../src/data';
import { DateRangePicker, defaultDateRangePresets } from '../src/data';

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
export const TableInSection: S = { render: () => <Page><Section header="Why deals are lost"><DataTable caption="Reasons" data={WIDE_ROWS} pageSize={5} columns={[{ key: 'name', header: 'Client', sticky: true }, { key: 'plan', header: 'Plan', sortable: true }, { key: 'msgs', header: 'Messages', align: 'end' as const, sortable: true }, { key: 'ltv', header: 'LTV', align: 'end' as const, sortable: true }]} /></Section></Page> };
export const TableWide: S = { render: () => <Page><DataTable caption="Clients" columns={WIDE_COLS} data={WIDE_ROWS} pageSize={8} maxHeight="360px" /></Page> };

export const DrawerSheetOnPhone: S = {
  parameters: { viewport: { defaultViewport: 'mobile1' } },
  render: () => (
    <AppRoot>
      <Drawer open onClose={() => {}} sheetOnPhone title="Client details" footer={<><Button variant="tinted">Cancel</Button><Button>Save</Button></>}>
        <Section header="Contact"><Cell>Anna</Cell><Cell>anna@example.com</Cell></Section>
      </Drawer>
    </AppRoot>
  ),
};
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

export const ListboxPlain: S = {
  render: () => (
    <Page><div className="sb-pad"><ListboxSelect plain triggerClassName="sb-plain-trigger" label="Plan" labelHidden options={PLANS} value="p1" onChange={() => {}} /></div></Page>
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

export const ShellRailGroups: S = {
  render: () => {
    const [v, setV] = useState('inbox');
    return (
      <AppShell
        sidebar={
          <Sidebar variant="rail" value={v} onChange={setV} header={<Avatar name="Ann Lee" size={36} />}
            groups={[
              { value: 'work', label: 'Work', icon: 'chat', items: [
                { value: 'inbox', label: 'Inbox', icon: 'chat' },
                { value: 'projects', label: 'Projects', icon: 'check', badge: 2, children: [{ value: 'p-web', label: 'Website' }, { value: 'p-app', label: 'Mobile app' }, { value: 'p-old', label: 'Archive' }] },
              ] },
              { value: 'admin', label: 'Admin', icon: 'settings', items: [{ value: 'users', label: 'Users', icon: 'user' }] },
            ]} />
        }
        topbar={<PageHeader title="Projects" />}>
        <div className="sb-cab"><Alert tone="info">Expandable group inside the rail panel. Collapse the rail: the panel becomes a flyout, the group still expands inline and picking a leaf closes it.</Alert></div>
      </AppShell>
    );
  },
};

export const ShellRail: S = {
  render: () => (
    <AppShell
      sidebar={
        <Sidebar variant="rail" value="inbox" header={<Avatar name="Ann Lee" size={36} />}
          search={<Input aria-label="Search" placeholder="Search" />}
          groups={[
            { value: 'work', label: 'Work', icon: 'chat', items: [{ value: 'inbox', label: 'Inbox', icon: 'chat', description: 'All conversations' }, { value: 'tasks', label: 'Tasks', icon: 'check', badge: 4 }] },
            { value: 'admin', label: 'Admin', icon: 'settings', dot: true, items: [{ value: 'users', label: 'Users', icon: 'user' }] },
          ]}
          railFooter={<IconButton icon="info" label="Help" />}
          footer={<Alert tone="info">Follow our channel</Alert>} />
      }
      topbar={<PageHeader title="Inbox" actions={<Button loading>Saving</Button>} />}>
      <div className="sb-cab"><Alert tone="info">Rail + panel sidebar.</Alert></div>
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

/* ---------- third batch: time fields, tree multiselect, rich menu, switch rows, tabs marks, skeleton, placeholder art, dialogs ---------- */
const REGIONS = [
  { value: 'eu', label: 'Europe', children: [{ value: 'de', label: 'Germany', children: [{ value: 'ber', label: 'Berlin' }, { value: 'muc', label: 'Munich' }] }, { value: 'fr', label: 'France' }] },
  { value: 'as', label: 'Asia' }, { value: 'af', label: 'Africa' }, { value: 'oc', label: 'Oceania' }, { value: 'na', label: 'North America' },
];
const Art = () => (
  <svg width="140" height="96" viewBox="0 0 140 96" aria-hidden="true"><rect x="10" y="14" width="120" height="68" rx="12" fill="none" stroke="currentColor" strokeWidth="2.5" opacity=".5" /><circle cx="46" cy="48" r="12" fill="currentColor" opacity=".35" /><path d="M66 40h44M66 56h28" stroke="currentColor" strokeWidth="4" strokeLinecap="round" opacity=".5" /></svg>
);

export const ThirdFields: S = {
  render: () => {
    const [time, setTime] = useState('09:30');
    const [when, setWhen] = useState('2026-12-09T09:30');
    const [tab, setTab] = useState('all');
    const [seg, setSeg] = useState('a');
    const [on, setOn] = useState(true);
    const [regions, setRegions] = useState(['ber']);
    return (
      <Page>
        <div className="sb-pad sb-stack">
          <DateField mode="time" label="Reminder time" value={time} onChange={setTime} />
          <DateField mode="datetime-local" label="Send at" value={when} onChange={setWhen} min="2026-12-01T00:00" />
          <MultiSelect label="Regions" options={REGIONS} value={regions} onChange={setRegions} />
          <InlineEdit label="Title" value="Spring campaign" onSave={() => {}} maxLength={40} allowEmpty={false} savedMessage="Saved" />
          <InlineEdit label="Slug" value="" onSave={() => {}} defaultEditing allowEmpty={false} placeholder="my-slug" />
          <Tabs label="Inbox" value={tab} onChange={setTab} options={[{ value: 'all', label: 'All' }, { value: 'new', label: 'New', badge: 7 }, { value: 'mine', label: 'Mine', dot: true }]} />
          <SegmentedControl label="View" value={seg} onChange={setSeg} options={[{ value: 'a', label: 'List', badge: 3 }, { value: 'b', label: 'Board', dot: true }]} />
          <List><Section header="Notifications"><Cell after={<Switch inline checked={on} onChange={setOn} label="Email" />}>Email</Cell><Cell><Switch checked={on} onChange={setOn} label="Digest" hint="One summary every morning" showLabel /></Cell></Section></List>
          <div className="sb-stack"><Skeleton width="60%" height={16} /><Skeleton variant="circle" width={56} height={56} /><Skeleton variant="block" height={64} radius={20} /></div>
          <Placeholder art={<Art />} title="No conversations yet" description="Clients will show up here as soon as they write to you." example={'Try searching: "order status"'} />
        </div>
      </Page>
    );
  },
};

export const MultiselectTreeOpen: S = {
  render: () => {
    const [v, setV] = useState(['ber', 'fr']);
    return <Page><div className="sb-pad"><MultiSelect label="Regions" options={REGIONS} value={v} onChange={setV} defaultOpen searchable /></div></Page>;
  },
};

export const MenuRichOpen: S = {
  render: () => (
    <Page>
      <div className="sb-pad">
        <Menu label="Rich actions" defaultOpen trigger={(p) => <Button variant="tinted" {...p}>Actions</Button>}
          items={[{ label: 'Command palette', icon: <Dot />, hint: '⌘K', onSelect() {} }, { label: 'Open docs', icon: 'share', href: 'https://example.com', target: '_blank' }, { label: 'Rename', icon: 'edit', hint: 'F2', onSelect() {} }, { divider: true }, { label: 'Delete', icon: 'trash', destructive: true, onSelect() {} }]} />
      </div>
    </Page>
  ),
};

export const DialogOpen: S = {
  render: () => {
    useEffect(() => { void dialog.prompt('Name of the new segment', { title: 'New segment', inputLabel: 'Segment name', placeholder: 'e.g. VIP clients', okLabel: 'Create' }); }, []);
    return <Page><div className="sb-pad"><p>Imperative dialog.prompt() opened on mount, without any provider.</p></div></Page>;
  },
};

export const FifthControls: S = {
  render: () => {
    const [qty, setQty] = useState(2);
    const [vol, setVol] = useState(40);
    const [page, setPage] = useState(5);
    const [ok, setOk] = useState(true);
    const [pick, setPick] = useState('a');
    const [seg, setSeg] = useState('s1');
    useEffect(() => { toast({ text: 'Balance is running low', tone: 'warning', duration: 0 }); }, []);
    return (
      <Page>
        <div className="sb-pad sb-stack">
          <div className="sb-row"><Button size="s">Small</Button><Button variant="success">Success</Button><Button variant="glass">Glass</Button><Button variant="tinted" as="a" href="https://example.com" target="_blank">Link</Button><IconButton icon="trash" label="Delete" tone="danger" variant="tinted" /></div>
          <div className="sb-row"><Badge count={4} tone="warning" /><Badge count={9} /><Badge count={2} tone="success" /><Badge count={1} tone="danger" /></div>
          <Input label="Search" density="compact" placeholder="Compact field" />
          <Input label="API key" mono defaultValue="sk_live_4f9a0c1d" />
          <Textarea label="Note" mono defaultValue={'{ "retry": 3 }'} />
          <Textarea label="Bio" counter maxLength={70} defaultValue="Hello" />
          <Checkbox checked={ok} onChange={setOk} label={<>I accept the <a href="https://example.com">terms</a></>} />
          <SegmentedControl label="Range" value={seg} onChange={setSeg} options={Array.from({ length: 7 }, (_, i) => ({ value: `s${i}`, label: `Range ${i + 1}` }))} />
          <div className="sb-row"><Stepper label="Quantity" value={qty} onChange={setQty} min={0} max={9} /><span>{qty} pcs</span></div>
          <Slider label="Volume" value={vol} onChange={setVol} format={(v) => `${v}%`} />
          <ProgressBar label="Upload" value={64} showValue /><ProgressBar label="Waiting" tone="warning" />
          <Pager page={page} pageCount={20} onPage={setPage} />
          <Accordion defaultValue={['a']} items={[{ value: 'a', title: 'How billing works', content: 'You pay per active conversation.' }, { value: 'b', title: 'Can I cancel?', content: 'Any time.' }]} />
          <StatCard label="Revenue" value="$4,210" delta={8} tone="success" spark={<Sparkline data={[3, 5, 4, 7, 6, 9, 12]} label="Revenue trend" />} />
          <List><Section header="Language"><Cell selected={pick === 'a'} onClick={() => setPick('a')}>English</Cell><Cell selected={pick === 'b'} onClick={() => setPick('b')}>Deutsch</Cell></Section><Section header="Header only section" /></List>
        </div>
      </Page>
    );
  },
};

export const FifthChat: S = {
  render: () => {
    const [text, setText] = useState('');
    return (
      <Page>
        <div className="sb-chatbox">
          <ChatList wallpaper aria-label="Conversation" unread={3}>
            <ChatBubble direction="in" avatarSpace joined tail={false} text="Hello! How can I help?" time="10:01" />
            <ChatBubble direction="in" avatar={<Avatar name="Maria K." size={28} />} text={'Your order is on its way.\n'} time="10:02" />
            <ChatBubble direction="out" text="Thanks, when does it arrive?" time="10:03" status="read" />
          </ChatList>
          <Composer value={text} onChange={setText} onSend={() => setText('')} maxLength={200} counter tools={<IconButton icon="sparkle" label="Suggest reply" />} meta="Enter sends, Shift+Enter adds a line" notice="Replying to Maria K." />
        </div>
      </Page>
    );
  },
};

const FIFTH_ROWS = Array.from({ length: 4 }, (_, i) => ({ id: i + 1, client: `Client ${i + 1}`, plan: ['Start', 'Pro'][i % 2], total: `$${40 + i * 25}` }));
export const FifthTable: S = {
  render: () => (
    <Page>
      <div className="sb-pad">
        <DataTable caption="Orders" data={FIFTH_ROWS} mobileCards pageSize={10} total={42} page={0} onPage={() => {}} onSortChange={() => {}}
          columns={[{ key: 'client', header: 'Client', sortable: true }, { key: 'plan', header: 'Plan' }, { key: 'total', header: 'Total', align: 'end' }]}
          renderExpanded={(r) => <p>Order history for {String(r.client)}</p>} rowTone={(r) => (r.id === 2 ? 'danger' : r.id === 1 ? 'success' : undefined)} />
      </div>
    </Page>
  ),
};

export const ListboxGroupsOpen: S = {
  render: () => {
    const [v, setV] = useState('new');
    return (
      <Page><div className="sb-pad">
        <ListboxSelect label="Status" value={v} onChange={setV} defaultOpen options={[{ group: 'Open' }, { value: 'new', label: 'New', hint: '12' }, { value: 'wip', label: 'In progress', hint: '4' }, { divider: true }, { group: 'Closed' }, { value: 'done', label: 'Done', description: 'Resolved by an agent' }]} />
      </div></Page>
    );
  },
};

export const FifthOverlays: S = {
  render: () => {
    const [open, setOpen] = useState(true);
    return (
      <Page>
        <PageHeader title="Orders" sticky blur align="start" back={{ href: '/', label: 'Home' }} actions={<IconButton icon="more" label="More" />} />
        <div className="sb-pad"><Button onClick={() => setOpen(true)}>Open modal</Button></div>
        <Modal open={open} onClose={() => setOpen(false)} title="Edit order" size="l" footer="Changes are saved when you press Save" actions={<><Button variant="plain" onClick={() => setOpen(false)}>Cancel</Button><Button variant="plain" onClick={() => setOpen(false)}>Save</Button></>}>
          <Input label="Customer" defaultValue="Maria K." />
        </Modal>
      </Page>
    );
  },
};

export const SixthMisc: S = {
  render: () => {
    const [bio, setBio] = useState('Short bio\nin two lines');
    const [tab, setTab] = useState('all');
    return (
      <Page>
        <div className="sb-pad sb-stack">
          <div className="sb-row">
            <Menu label="Actions" defaultOpen={false} trigger={(p) => <Button variant="tinted" {...p}>Actions</Button>} items={[{ label: 'Export', badge: 'new', onSelect() {} }, { label: 'Automations', badge: 'soon', onSelect() {} }]} />
            <Tooltip text="Copy the invite link" placement="auto" delay={200}><IconButton icon="copy" label="Copy link" /></Tooltip>
          </div>
          <Tabs label="Inbox" value={tab} onChange={setTab} options={[{ value: 'all', label: 'All', badge: 'new' }, { value: 'mine', label: 'Mine', badge: 3 }]} />
          <InlineEdit label="Bio" value={bio} multiline onSave={async (v) => { setBio(v); }} renderValue={(v) => <span>{v}</span>} />
          <InlineEdit label="Slug" value="spring-sale" defaultEditing onSave={() => Promise.reject(new Error('This slug is already taken'))} />
          <Input label="Email" error="Enter a valid email" defaultValue="maria@" />
          <Select label="Country" error="Choose a country"><option>Germany</option></Select>
          <div className="sb-row"><QrCode value="https://t.me/retensy_bot?start=invite" label="Invite QR code" size={160} /><QrCode value="https://t.me/retensy_bot?start=invite" tone="classic" size={96} label="Classic QR code" /></div>
          <JumpButton fixed={false} threshold={-1} count={2} label="Jump to latest" direction="up" />
        </div>
      </Page>
    );
  },
};

export const SeventhPickers: S = {
  render: () => {
    const [plan, setPlan] = useState('pro');
    const [tags, setTags] = useState(['a']);
    const [one, setOne] = useState('new');
    const [on, setOn] = useState(false);
    const [txt, setTxt] = useState('Dear {name}, your order {id} shipped');
    return (
      <Page>
        <div className="sb-pad sb-stack">
          <div className="sb-row"><FilePicker accept="image/*" onFiles={() => {}}>Upload image</FilePicker></div>
          <FilePicker variant="dropzone" accept=".pdf" hint="PDF up to 10 MB" onFiles={() => {}}>Drop a PDF here</FilePicker>
          <ChipGroup label="Status" value={one} onChange={setOne} options={[{ value: 'new', label: 'New', count: 12 }, { value: 'open', label: 'Open', count: 4 }, { value: 'done', label: 'Done', disabled: true }]} />
          <ChipGroup label="Tags" multiple removable value={tags} onChange={setTags} options={[{ value: 'a', label: 'Alpha' }, { value: 'b', label: 'Beta' }, { value: 'c', label: 'Gamma' }]} />
          <div className="sb-row"><Chip>Static</Chip><ToggleChip selected={on} onToggle={setOn}>Toggle</ToggleChip></div>
          <ChoiceCard name="plan" checked={plan === 'start'} onChange={() => setPlan('start')} title="Start" description="For a single channel" aside="$9" />
          <ChoiceCard name="plan" checked={plan === 'pro'} onChange={() => setPlan('pro')} title="Pro" description="Unlimited channels and AI" aside="$29" />
          <Card title="Spring sale" subtitle="Ends Friday" onClick={() => {}} tone="accent" footer={<Button variant="tinted">Edit</Button>}>Ten products, three channels.</Card>
          <Cell onClick={() => {}} subtitle="Last seen today" action={<IconButton icon="close" label="Remove" />}>Maria K.</Cell>
          <Input label="Search" type="search" defaultValue="invoice" />
          <Input label="Name" error={true} defaultValue="" />
          <Textarea label="Template" value={txt} onChange={(e) => setTxt(e.target.value)} highlights={[{ start: 5, end: 11, tone: 'accent' }, { start: 24, end: 28 }]} />
          <Switch label="Auto reply" checked={on} onChange={setOn} count={3} />
          <Pager page={1} pageCount={5} onPage={() => {}} totalLabel="Total 128" />
          <Tabs label="Categories" scrollable value="all" onChange={() => {}} options={['all','shoes','coats','hats','bags','belts','socks','gloves','scarves','ties'].map((v) => ({ value: v, label: v[0]!.toUpperCase() + v.slice(1) }))} />
          <SegmentedControl label="View" value="a" onChange={() => {}} options={[{ value: 'a', label: 'List' }, { value: 'b', label: 'Board', disabled: true, tooltip: 'Coming soon' }]} />
          <StatCard label="Revenue" value="$4,210" delta={<span>+8% vs last week</span>} />
        </div>
      </Page>
    );
  },
};

/** API gaps: Skeleton presets, ListboxSelect disabled, InlineEdit clickToEdit=false, Modal dismissOutside=false. */
export const ApiGaps: S = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <AppRoot>
        <Page>
          <div className="sb-pad sb-stack">
            <ListboxSelect label="Locked" value="a" disabled onChange={() => {}} options={[{ value: 'a', label: 'Alpha' }]} />
            <InlineEdit label="Name" value="Read-only until a menu opens it" clickToEdit={false} onSave={() => {}} />
            <Button onClick={() => setOpen(true)}>Open guarded modal</Button>
            <Modal open={open} onClose={() => setOpen(false)} title="Save your key" dismissOutside={false}>Escape and backdrop are ignored; use the X.</Modal>
            <Section header="List"><SkeletonList rows={3} /></Section>
            <Section header="Table"><SkeletonTable rows={3} cols={4} /></Section>
            <SkeletonCards count={3} avatar />
          </div>
        </Page>
      </AppRoot>
    );
  },
};

/** Tabs: underline (cabinet default) vs filled pills; `wrap` lays long labels on several lines on a phone instead of clipping them. */
export const PillTabs: S = {
  globals: { appearance: 'cabinet' },
  render: () => {
    const [a, setA] = useState('all'); const [b, setB] = useState('mine'); const [c, setC] = useState('all');
    const opts = [{ value: 'all', label: 'All conversations' }, { value: 'new', label: 'New', badge: 7 }, { value: 'mine', label: 'Assigned to me', dot: true }, { value: 'closed', label: 'Closed this month' }, { value: 'spam', label: 'Spam and blocked' }];
    return (
      <Page><div className="sb-pad sb-stack">
        <Tabs label="Underline" value={a} onChange={setA} options={opts.slice(0, 3)} />
        <Tabs label="Pills" variant="pills" value={b} onChange={setB} options={opts.slice(0, 3)} />
        <Tabs label="Pills wrapped" variant="pills" wrap value={c} onChange={setC} options={opts} />
      </div></Page>
    );
  },
};

/** `AppRoot embedded`: inherits the host page font, size and background instead of forcing its own. */
export const EmbeddedRoot: S = {
  parameters: { ownRoot: true },
  render: () => (
    <div style={{ fontFamily: 'Georgia, serif', fontSize: 17, background: '#fff7e6', padding: 16, color: '#222' }}>
      <p>Host page paragraph in the host font.</p>
      <AppRoot embedded scheme="light" appearance="cabinet" syncBars={false}>
        <p>Embedded root text keeps the host font and background.</p>
        <Select label="Plan" options={[{ value: 'free', label: 'Free' }, { value: 'pro', label: 'Pro' }]} defaultValue="pro" onValueChange={() => {}} />
        <Button variant="filled">Save</Button>
      </AppRoot>
    </div>
  ),
};

/* ---- Kanban and DateRangePicker ---- */
type Deal = { id: string; name: string; sum: string; owner: string };
const DEAL_COLS = [
  { id: 'new', title: 'New', tone: 'accent' as const, items: [{ id: '1', name: 'Website redesign', sum: '$4,800', owner: 'Ann' }, { id: '2', name: 'Support plan', sum: '$900', owner: 'Max' }] },
  { id: 'talk', title: 'Negotiation', tone: 'warning' as const, items: [{ id: '3', name: 'CRM rollout', sum: '$12,000', owner: 'Ann' }] },
  { id: 'won', title: 'Won', tone: 'success' as const, items: [] as Deal[] },
];
function KanbanDemo() {
  const [cols, setCols] = useState(DEAL_COLS);
  return (
    <Page>
      <KanbanBoard label="Deals" columns={cols.map((c) => ({ ...c, subtitle: `${c.items.length} deals` }))} getId={(d: Deal) => d.id} onCardClick={() => {}}
        onMove={({ id, from, to }) => setCols((cs) => { const item = cs.find((c) => c.id === from)?.items.find((d) => d.id === id); return item ? cs.map((c) => c.id === from ? { ...c, items: c.items.filter((d) => d.id !== id) } : c.id === to ? { ...c, items: [...c.items, item] } : c) : cs; })}
        renderCard={(d: Deal) => <><strong>{d.name}</strong><p className="sb-h1">{d.sum} · {d.owner}</p></>} renderColumnFooter={() => <Button variant="plain" size="s" stretched>Add deal</Button>} />
    </Page>
  );
}
export const Kanban: S = { render: () => <KanbanDemo /> };
function RangeDemo() {
  const [r, setR] = useState(defaultDateRangePresets()[2]!.range());
  return <Page><DateRangePicker value={r} onChange={setR} /></Page>;
}
export const DateRange: S = { render: () => <RangeDemo /> };

export const TableMobileList: S = {
  parameters: { viewport: { defaultViewport: 'mobile1' } },
  render: () => (
    <Page>
      <div className="sb-pad">
        <DataTable caption="Orders" data={FIFTH_ROWS} mobileCards pageSize={10}
          columns={[{ key: 'client', header: 'Client', mobile: 'title' }, { key: 'plan', header: 'Plan', mobile: 'subtitle' }, { key: 'total', header: 'Total', align: 'end', mobile: 'value' }]} />
      </div>
    </Page>
  ),
};

const LIST_ROWS = Array.from({ length: 4 }, (_, i) => ({ id: i + 1, name: `Client ${i + 1}`, email: `client${i + 1}@example.com`, total: `$${40 + i * 25}` }));
export const TableListExpandable: S = {
  parameters: { viewport: { defaultViewport: 'mobile1' } },
  render: () => (
    <Page>
      <div className="sb-pad">
        <DataTable caption="Clients" data={LIST_ROWS} mobileCards pageSize={10} rowKey={(r) => r.id}
          renderExpanded={(r) => <p>Details for {String(r.name)}</p>}
          columns={[{ key: 'name', header: 'Client', mobile: 'title' }, { key: 'email', header: 'Email', mobile: 'subtitle' }, { key: 'total', header: 'Total', align: 'end', mobile: 'value' }]} />
      </div>
    </Page>
  ),
};

/** One toolbar scheme: search grows, icon actions on the right share its height, fill and radius. */
export const SearchBarWithAction: S = {
  render: () => {
    const [q, setQ] = useState('');
    return (
      <AppRoot appearance="cabinet" style={{ padding: 16, maxWidth: 520 }}>
        <SearchBar value={q} onChange={setQ} placeholder="Search sections" actions={<IconButton icon="plus" label="Add section" variant="field" />} />
      </AppRoot>
    );
  },
};
