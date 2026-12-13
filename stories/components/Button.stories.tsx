import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../../src';

const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  args: { children: 'Continue', variant: 'filled', size: 'm', loading: false, disabled: false, stretched: false },
  argTypes: {
    variant: { control: 'select', options: ['filled', 'tinted', 'plain', 'danger', 'success', 'glass'] },
    size: { control: 'select', options: ['s', 'm', 'l'] },
    loading: { control: 'boolean' }, disabled: { control: 'boolean' }, stretched: { control: 'boolean' },
    children: { control: 'text' }, before: { control: false }, as: { control: false },
  },
  parameters: { docs: { description: { component: 'The kit button: six variants, three sizes, a loading state, and `as` to render a link or router component.' } } },
} satisfies Meta<typeof Button>;
export default meta;
type S = StoryObj<typeof meta>;

export const Default: S = {};
export const Variants: S = {
  render: (a) => <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', padding: 16 }}>{(['filled', 'tinted', 'plain', 'danger', 'success', 'glass'] as const).map((v) => <Button key={v} {...a} variant={v}>{v}</Button>)}</div>,
};
export const Sizes: S = {
  render: (a) => <div style={{ display: 'flex', gap: 8, alignItems: 'center', padding: 16 }}>{(['s', 'm', 'l'] as const).map((s) => <Button key={s} {...a} size={s}>Size {s}</Button>)}</div>,
};
export const Loading: S = { args: { loading: true } };
export const Disabled: S = { args: { disabled: true } };
export const Stretched: S = { args: { stretched: true } };
export const AsLink: S = { args: { as: 'a', href: '#', children: 'Open link' }, argTypes: { as: { control: false } } };
