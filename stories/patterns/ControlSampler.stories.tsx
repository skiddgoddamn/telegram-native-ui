import { QrCode } from '../../src/qr';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useState } from 'react';
import {
  Accordion, AppRoot, Badge, Button, Card, Cell, CellIcon, Checkbox, Chip, ChipGroup, ChoiceCard, ColorField, DateField, FilePicker, InlineEdit, Input, JumpButton,
  IconButton, List, ListboxSelect, Menu, Modal, MultiSelect, Page, Pager, Placeholder, ProgressBar, SegmentedControl, Section, Select, Skeleton, SkeletonCards, SkeletonList, SkeletonTable,
  Slider, Stepper, Switch, Tabs, Textarea, ToggleChip, Tooltip, toast,
} from '../../src';
import { Sparkline, StatCard } from '../../src/data';
import { Art, Dot, Fields as FieldsDemo, PLANS, REGIONS } from '../fixtures';

/** Mixed form-control samplers used for visual and accessibility regression across platforms. */
const meta: Meta = {
  title: 'Patterns/Control sampler',
  parameters: { layout: 'fullscreen', docs: { description: { component: 'Several kit controls stacked on one page: fields, pickers, steppers, tabs, skeletons, tooltips and error states.' } } },
};
export default meta;
type S = StoryObj;

export const Fields: S = { render: () => <FieldsDemo /> };

export const ColorAndPlan: S = {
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

export const TimeTabsAndStates: S = {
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
          <SegmentedControl fit label="Fit" value={seg} onChange={setSeg} options={[{ value: "a", label: "Info" }, { value: "b", label: "Chat" }, { value: "c", label: "Description" }, { value: "d", label: "Subtasks" }, { value: "e", label: "Log" }]} />
          <List><Section header="Notifications"><Cell after={<Switch inline checked={on} onChange={setOn} label="Email" />}>Email</Cell><Cell><Switch checked={on} onChange={setOn} label="Digest" hint="One summary every morning" showLabel /></Cell></Section></List>
          <div className="sb-stack"><Skeleton width="60%" height={16} /><Skeleton variant="circle" width={56} height={56} /><Skeleton variant="block" height={64} radius={20} /></div>
          <Placeholder art={<Art />} title="No conversations yet" description="Clients will show up here as soon as they write to you." example={'Try searching: "order status"'} />
        </div>
      </Page>
    );
  },
};

export const Controls: S = {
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

export const MenusTooltipsAndErrors: S = {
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

export const PickersAndCards: S = {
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

/** Skeleton presets, ListboxSelect disabled, InlineEdit clickToEdit=false, Modal dismissOutside=false. */
export const DisabledGuardedAndSkeletons: S = {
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
