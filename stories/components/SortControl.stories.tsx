import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Page, SortControl, type SortDir } from '../../src';

const OPTIONS = [{ value: 'date', label: 'Date' }, { value: 'name', label: 'Name' }, { value: 'size', label: 'Size' }];

const meta = {
  title: 'Components/SortControl',
  component: SortControl,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen', docs: { description: { component: 'Sort pill with a menu: the field plus ascending / descending.' } } },
  args: { options: OPTIONS, value: 'date', dir: 'desc', onChange: () => {} },
} satisfies Meta<typeof SortControl>;
export default meta;
type S = StoryObj<typeof meta>;

export const Variants: S = {
  globals: { appearance: 'cabinet' },
  render: () => {
    const [v, setV] = useState('date'); const [d, setD] = useState<SortDir>('desc');
    const on = (value: string, dir: SortDir) => { setV(value); setD(dir); };
    return (
      <Page><div className="sb-pad sb-stack">
        <div><SortControl label="Sort" options={OPTIONS} value={v} dir={d} onChange={on} align="start" /> <SortControl compact label="Sort" options={OPTIONS} value={v} dir={d} onChange={on} /></div>
      </div></Page>
    );
  },
};
