import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Page, SegmentedControl } from '../../src';

const OPTS = Array.from({ length: 14 }, (_, i) => ({ value: `v${i}`, label: `Section ${i + 1}` }));

const meta = {
  title: 'Components/SegmentedControl',
  component: SegmentedControl,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen', docs: { description: { component: 'Many items overflow: the wheel scrolls it sideways, picking an edge item (or arrow keys) smoothly reveals its neighbours, soft fades hint at hidden content.' } } },
} satisfies Meta<typeof SegmentedControl>;
export default meta;
type S = StoryObj<typeof meta>;

export const ManyItems: S = {
  args: { label: 'Sections', value: 'v0', onChange: () => {}, options: OPTS },
  render: (a) => {
    const [v, setV] = useState('v0');
    return <Page><div style={{ maxWidth: 360 }}><SegmentedControl {...a} value={v} onChange={setV} /></div></Page>;
  },
};
