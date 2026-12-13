import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { ListboxSelect, Page } from '../../src';
import { PLANS } from '../fixtures';

const meta = {
  title: 'Components/ListboxSelect',
  component: ListboxSelect,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen', docs: { description: { component: 'Single-select dropdown that renders its own list: descriptions, icons, groups, optional search and keyboard support.' } } },
  args: { label: 'Plan', options: PLANS, value: 'p1', onChange: () => {}, defaultOpen: false, disabled: false, plain: false, compact: false, labelHidden: false },
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    hint: { control: 'text' },
    searchable: { control: 'select', options: [true, false, 'auto'] },
    defaultOpen: { control: 'boolean' },
    disabled: { control: 'boolean' },
    plain: { control: 'boolean' },
    compact: { control: 'boolean' },
    labelHidden: { control: 'boolean' },
  },
} satisfies Meta<typeof ListboxSelect>;
export default meta;
type S = StoryObj<typeof meta>;

export const Open: S = {
  args: { defaultOpen: true },
  render: (args) => <Page><div className="sb-pad"><ListboxSelect {...args} /></div></Page>,
};

export const Plain: S = {
  args: { plain: true, labelHidden: true, triggerClassName: 'sb-plain-trigger' },
  render: (args) => <Page><div className="sb-pad"><ListboxSelect {...args} /></div></Page>,
};

export const GroupsOpen: S = {
  args: { label: 'Status', defaultOpen: true },
  render: (args) => {
    const [v, setV] = useState('new');
    return (
      <Page><div className="sb-pad">
        <ListboxSelect {...args} value={v} onChange={setV} options={[{ group: 'Open' }, { value: 'new', label: 'New', hint: '12' }, { value: 'wip', label: 'In progress', hint: '4' }, { divider: true }, { group: 'Closed' }, { value: 'done', label: 'Done', description: 'Resolved by an agent' }]} />
      </div></Page>
    );
  },
};
