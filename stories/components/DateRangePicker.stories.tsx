import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Page } from '../../src';
import { DateRangePicker, defaultDateRangePresets } from '../../src/data';

type Args = { preset: number };
const meta: Meta<Args> = {
  title: 'Components/DateRangePicker',
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen', docs: { description: { component: 'Date range field with preset ranges (today, last 7 days, this month...) and a custom range.' } } },
  args: { preset: 2 },
  argTypes: { preset: { control: { type: 'number', min: 0, max: 5 }, description: 'Index of the default preset used as the initial value' } },
};
export default meta;
type S = StoryObj<Args>;

export const Default: S = {
  render: (args) => {
    const presets = defaultDateRangePresets();
    const [r, setR] = useState((presets[args.preset] ?? presets[2]!).range());
    return <Page><DateRangePicker value={r} onChange={setR} /></Page>;
  },
};
