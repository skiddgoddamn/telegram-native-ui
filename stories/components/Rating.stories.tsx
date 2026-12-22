import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Rating } from '../../src';

const meta = {
  title: 'Components/Rating',
  component: Rating,
  tags: ['autodocs'],
  args: { label: 'Rating', value: 4.6, max: 5, size: 'm', disabled: false },
  argTypes: { size: { control: 'select', options: ['s', 'm', 'l'] }, value: { control: { type: 'number', min: 0, max: 5, step: 0.1 } }, onChange: { control: false }, formatValue: { control: false } },
  parameters: { docs: { description: { component: 'Star score: read-only with a fractional fill, or a radio group when `onChange` is passed.' } } },
} satisfies Meta<typeof Rating>;
export default meta;
type S = StoryObj<typeof meta>;

export const ReadOnly: S = { args: { caption: '4.6 (12)' } };
export const Sizes: S = { render: (a) => <div style={{ display: 'grid', gap: 12, padding: 16 }}>{(['s', 'm', 'l'] as const).map((s) => <Rating key={s} {...a} size={s} label={`Size ${s}`} />)}</div> };
export const Interactive: S = { render: function R(a) { const [v, setV] = useState(4); return <Rating {...a} size="l" value={v} onChange={setV} />; } };
export const Disabled: S = { args: { value: 3, disabled: true, onChange: () => {} } };
