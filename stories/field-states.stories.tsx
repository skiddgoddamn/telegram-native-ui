import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button, Cell, Page, Checkbox, Chip, Input, ListboxSelect, Section, Select, SearchBar, ToggleChip } from '../src';

const meta: Meta = { title: 'Patterns/Field states', parameters: { layout: 'padded' } };
export default meta;

const options = [{ value: 'ru', label: 'Russia' }, { value: 'kz', label: 'Kazakhstan' }, { value: 'by', label: 'Belarus' }, { value: 'am', label: 'Armenia' }];

export const SelectPlaceholder: StoryObj = {
  render: () => <div style={{ display: 'grid', gap: 12, maxWidth: 360 }}><Select label="Country" placeholder="Choose a country" options={options} /><Select label="Country (set)" defaultValue="kz" options={options} /></div>,
};
export const SelectSearchable: StoryObj = {
  render: () => { const [v, setV] = useState(''); return <div style={{ maxWidth: 360 }}><Select searchable label="Country" placeholder="Choose a country" value={v} onValueChange={setV} options={options} /></div>; },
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
