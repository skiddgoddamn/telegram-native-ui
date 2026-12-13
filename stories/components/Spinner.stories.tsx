import type { Meta, StoryObj } from '@storybook/react-vite';
import { Spinner } from '../../src';

const meta = {
  title: 'Components/Spinner',
  component: Spinner,
  tags: ['autodocs'],
  args: { size: 24, label: 'Loading' },
  argTypes: {
    size: { control: { type: 'number', min: 12, max: 96, step: 2 } },
    label: { control: 'text', description: 'Accessible label. Empty string makes the spinner decorative.' },
  },
  parameters: { docs: { description: { component: 'Indeterminate loading indicator. The label is exposed as role="status" unless empty.' } } },
} satisfies Meta<typeof Spinner>;
export default meta;
type S = StoryObj<typeof meta>;

export const Default: S = {};
export const Sizes: S = { render: () => <div style={{ display: 'flex', gap: 16, alignItems: 'center', padding: 16 }}>{[16, 24, 32, 48, 64].map((s) => <Spinner key={s} size={s} />)}</div> };
export const Decorative: S = { args: { label: '' } };
