import type { Meta, StoryObj } from '@storybook/react-vite';
import { DateField, Select } from '../src';

const meta: Meta = { title: 'Patterns/Select picker', parameters: { layout: 'padded' } };
export default meta;

const few = [{ value: 'a', label: 'Alpha' }, { value: 'b', label: 'Beta' }, { value: 'c', label: 'Gamma' }];
const many = Array.from({ length: 12 }, (_, i) => ({ value: `v${i}`, label: `Option ${i + 1}` }));

export const Auto: StoryObj = { name: 'Auto: kit list with a mouse, native on touch', render: () => <div style={{ maxWidth: 360 }}><Select label="Role" options={few} defaultValue="a" /></div> };
export const ManyOptions: StoryObj = { name: 'More than 8 options: filter box', render: () => <div style={{ maxWidth: 360 }}><Select label="Country" options={many} placeholder="Choose" /></div> };
export const Forced: StoryObj = { name: 'picker="native" and "listbox"', render: () => <div style={{ maxWidth: 360, display: 'grid', gap: 12 }}><Select label="Native" picker="native" options={few} defaultValue="b" /><Select label="Listbox" picker="listbox" options={few} defaultValue="b" /></div> };
export const Compact: StoryObj = { name: 'density="compact": 36px list and date field', render: () => <div style={{ maxWidth: 360, display: 'grid', gap: 12 }}><Select label="Listbox" density="compact" picker="listbox" options={few} defaultValue="b" /><DateField label="Date" density="compact" value="2026-12-09" onChange={() => {}} /></div> };
