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

const PERIODS = [{ value: 'm', label: 'Month' }, { value: 'q', label: '3 months −5%' }, { value: 'h', label: '6 months −10%' }, { value: 'y', label: 'Year −17%' }];

/** One row and wrapped rows (an app lays long labels out as a 2×2 grid). On touch devices every segment is at least 44px tall, with a mouse it keeps the compact height; the text stays centred. */
export const TouchTargets: S = {
  args: { label: 'Period', value: 'm', onChange: () => {}, options: PERIODS },
  render: (a) => {
    const [v, setV] = useState('m');
    return (
      <Page>
        <style>{'.demo-grid .tnu-seg { grid-auto-flow: row; grid-template-columns: 1fr 1fr; } .demo-grid .tnu-seg__thumb { display: none; } .tnu-root .demo-grid .tnu-seg__item { min-height: 36px; white-space: normal; }'}</style>
        <div style={{ maxWidth: 360, display: 'grid', gap: 12, padding: 16 }}>
          <div data-testid="seg-row"><SegmentedControl label="Range" value={v} onChange={setV} options={[{ value: 'm', label: 'List', badge: 3 }, { value: 'q', label: 'Board', dot: true }]} /></div>
          <div data-testid="seg-grid" className="demo-grid"><SegmentedControl {...a} value={v} onChange={setV} /></div>
        </div>
      </Page>
    );
  },
};
