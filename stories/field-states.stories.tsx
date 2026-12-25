import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { AppRoot, Button, Cell, Page, Checkbox, Chip, Input, ListboxSelect, Section, Select, SearchBar, ToggleChip } from '../src';

const meta: Meta = { title: 'Patterns/Field states', parameters: { layout: 'padded' } };
export default meta;

const options = [{ value: 'ru', label: 'Russia' }, { value: 'kz', label: 'Kazakhstan' }, { value: 'by', label: 'Belarus' }, { value: 'am', label: 'Armenia' }];

export const SelectPlaceholder: StoryObj = {
  render: () => <div style={{ display: 'grid', gap: 12, maxWidth: 360 }}><Select label="Country" placeholder="Choose a country" options={options} /><Select label="Country (set)" defaultValue="kz" options={options} /></div>,
};
export const SelectSearchable: StoryObj = {
  render: () => { const [v, setV] = useState(''); return <div style={{ maxWidth: 360 }}><Select searchable label="Country" placeholder="Choose a country" value={v} onValueChange={setV} options={options} /></div>; },
};
/** `fieldClassName` / `fieldStyle` reach the outer field whether `Select` draws the native picker or the kit list. */
export const SelectFieldClass: StoryObj = {
  render: () => <div style={{ display: 'grid', gap: 12, maxWidth: 360 }}><Select searchable label="Country" fieldClassName="host-field" fieldStyle={{ maxWidth: 240 }} defaultValue="kz" options={options} /><Select picker="native" label="Country (native)" fieldClassName="host-field" fieldStyle={{ maxWidth: 240 }} defaultValue="kz" options={options} /></div>,
};
export const CheckboxIndeterminate: StoryObj = {
  render: () => {
    const [rows, setRows] = useState([true, false, false]);
    const all = rows.every(Boolean), some = rows.some(Boolean);
    return (
      <div style={{ display: 'grid', gap: 8 }}>
        <Checkbox showLabel label="All rows" checked={all} indeterminate={some && !all} onChange={(v) => setRows(rows.map(() => v))} />
        {rows.map((r, i) => <Checkbox key={i} showLabel label={`Row ${i + 1}`} checked={r} onChange={(v) => setRows(rows.map((x, j) => (j === i ? v : x)))} />)}
      </div>
    );
  },
};
export const ChipDanger: StoryObj = {
  render: () => <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}><Chip onRemove={() => {}}>ann@example.com</Chip><Chip tone="danger" onRemove={() => {}}>not-an-email</Chip></div>,
};
export const ToolbarRow: StoryObj = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <SearchBar value="" onChange={() => {}} label="Search" placeholder="Search" clearLabel="Clear" />
      <ListboxSelect compact fit label="Period" labelHidden value="all" onChange={() => {}} options={[{ value: 'all', label: 'All time' }, { value: 'week', label: 'Week' }]} />
      <ToggleChip size="m" selected={false} onToggle={() => {}}>With media</ToggleChip>
    </div>
  ),
};
export const InputInSection: StoryObj = {
  render: () => (
    <div style={{ maxWidth: 390 }}>
      <Section header="API key" footer="Saved key sk-ant-...a1b2">
        <Input type="password" placeholder="New key, if needed" after={<Button size="s">Save</Button>} />
      </Section>
      <Section header="Balance">
        <Input before={<span>Left in Console</span>} type="number" defaultValue="0.00" after={<Button size="s">Check</Button>} />
        <Input before={<span>Starting credits</span>} type="number" defaultValue="198.00" after={<Button size="s">Apply</Button>} />
        <Cell>Reset spent</Cell>
      </Section>
    </div>
  ),
};
export const PageFlush: StoryObj = {
  render: () => <Page flush><div style={{ height: 160, background: 'var(--tnu-fill)' }}>Full-bleed first block starts at y=0</div><Section header="Profile"><Cell>Name</Cell></Section></Page>,
};
/** Regression: a host class on a `plain` ListboxSelect trigger (padding, border) must survive the kit button reset, and a hostile global `button { padding: 0 }` must not strip the default trigger's inner padding. */
export const SelectTriggerPadding: StoryObj = {
  render: () => {
    const opts = [{ value: 'a', label: 'Site' }, { value: 'b', label: 'Other' }];
    return (
      <div style={{ display: 'grid', gap: 12, maxWidth: 360 }}>
        <style>{'.host-select { width: 100%; padding: 11px 16px; border: 1px solid #ccc; border-radius: 12px; background: #fff; color: #111; } button { padding: 0; }'}</style>
        <div data-testid="default"><ListboxSelect label="Default" value="a" onChange={() => {}} options={opts} /></div>
        <div data-testid="plain"><ListboxSelect plain triggerClassName="host-select" label="Plain" value="a" onChange={() => {}} options={opts} /></div>
        <AppRoot appearance="cabinet">
          <div data-testid="cabinet-default"><ListboxSelect label="Cabinet" value="a" onChange={() => {}} options={opts} /></div>
          <div data-testid="cabinet-plain"><ListboxSelect plain triggerClassName="host-select" label="Cabinet plain" value="a" onChange={() => {}} options={opts} /></div>
        </AppRoot>
      </div>
    );
  },
};
