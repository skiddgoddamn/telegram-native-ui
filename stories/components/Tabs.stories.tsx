import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Page, Tabs } from '../../src';

const OPTS = [{ value: 'all', label: 'All conversations' }, { value: 'new', label: 'New', badge: 7 }, { value: 'mine', label: 'Assigned to me', dot: true }, { value: 'closed', label: 'Closed this month' }, { value: 'spam', label: 'Spam and blocked' }];

const meta = {
  title: 'Components/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen', docs: { description: { component: 'Tab bar: underline (cabinet default) or filled pills; `wrap` lays long labels on several lines instead of clipping.' } } },
  args: { label: 'Inbox', value: 'all', onChange: () => {}, options: OPTS.slice(0, 3), variant: 'underline', wrap: false, scrollable: false },
  argTypes: {
    label: { control: 'text' },
    variant: { control: 'select', options: ['underline', 'pills'] },
    wrap: { control: 'boolean' },
    scrollable: { control: 'boolean' },
  },
} satisfies Meta<typeof Tabs>;
export default meta;
type S = StoryObj<typeof meta>;

/** Underline vs filled pills vs wrapped pills. */
export const Variants: S = {
  globals: { appearance: 'cabinet' },
  render: () => {
    const [a, setA] = useState('all'); const [b, setB] = useState('mine'); const [c, setC] = useState('all');
    return (
      <Page><div className="sb-pad sb-stack">
        <Tabs label="Underline" value={a} onChange={setA} options={OPTS.slice(0, 3)} />
        <Tabs label="Pills" variant="pills" value={b} onChange={setB} options={OPTS.slice(0, 3)} />
        <Tabs label="Pills wrapped" variant="pills" wrap value={c} onChange={setC} options={OPTS} />
      </div></Page>
    );
  },
};

export const Playground: S = {
  globals: { appearance: 'cabinet' },
  render: (args) => {
    const [v, setV] = useState(args.value);
    return <Page><div className="sb-pad"><Tabs {...args} value={v} onChange={setV} /></div></Page>;
  },
};
