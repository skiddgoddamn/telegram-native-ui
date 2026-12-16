import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Checkbox, Chip, ListboxSelect, Select, SearchBar, ToggleChip } from '../src';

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
