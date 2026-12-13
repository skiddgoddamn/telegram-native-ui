import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { MultiSelect, Page } from '../../src';
import { Fields, REGIONS, TAGS } from '../fixtures';

const meta = {
  title: 'Components/MultiSelect',
  component: MultiSelect,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen', docs: { description: { component: 'Multi-pick field: chips for the selected values and a checkmark listbox with search and nested options.' } } },
  args: { label: 'Regions', options: REGIONS, value: ['ber', 'fr'], onChange: () => {}, defaultOpen: true, searchable: true },
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    hint: { control: 'text' },
    searchable: { control: 'select', options: [true, false, 'auto'] },
    layout: { control: 'select', options: ['inline', 'chips-above'] },
    defaultOpen: { control: 'boolean' },
  },
} satisfies Meta<typeof MultiSelect>;
export default meta;
type S = StoryObj<typeof meta>;

/** Tags field next to a date field and inline edits, with the list open. */
export const Open: S = { render: () => <Fields open /> };

export const TreeOpen: S = {
  render: (args) => {
    const [v, setV] = useState(args.value);
    return <Page><div className="sb-pad"><MultiSelect {...args} value={v} onChange={setV} /></div></Page>;
  },
};

export const FlatTags: S = {
  args: { label: 'Tags', options: TAGS, value: ['vip'], defaultOpen: false, searchable: 'auto', placeholder: 'Add tag' },
  render: (args) => {
    const [v, setV] = useState(args.value);
    return <Page><div className="sb-pad"><MultiSelect {...args} value={v} onChange={setV} /></div></Page>;
  },
};
