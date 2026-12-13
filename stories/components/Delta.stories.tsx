import type { Meta, StoryObj } from '@storybook/react-vite';
import { Delta } from '../../src/data';

const meta = {
  title: 'Components/Delta',
  component: Delta,
  tags: ['autodocs'],
  args: { value: 12.5, percent: true },
  argTypes: {
    value: { control: 'number', description: 'Number gets sign and arrow automatically; strings are shown as-is (leading - marks negative).' },
    percent: { control: 'boolean' }, className: { control: 'text' },
  },
  parameters: { docs: { description: { component: 'Signed change readout: green up arrow for growth, red down arrow for decline.' } } },
} satisfies Meta<typeof Delta>;
export default meta;
type S = StoryObj<typeof meta>;

export const Default: S = {};
export const Negative: S = { args: { value: -4.2 } };
export const Absolute: S = { args: { value: 1200, percent: false } };
export const StringValue: S = { args: { value: '-3.1', percent: true } };
