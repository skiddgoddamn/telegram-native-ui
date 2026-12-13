import { useRef, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, Cell, Popover } from '../../src';

const meta = {
  title: 'Components/Popover',
  component: Popover,
  tags: ['autodocs'],
  args: { open: false, onClose: () => {}, anchor: { current: null }, children: null, align: 'start', matchWidth: false },
  argTypes: {
    align: { control: 'inline-radio', options: ['start', 'end'] },
    matchWidth: { control: 'boolean' },
    open: { control: false }, onClose: { control: false }, anchor: { control: false }, children: { control: false },
    role: { control: 'text' }, id: { control: 'text' }, className: { control: 'text' },
  },
  parameters: { docs: { description: { component: 'Anchored floating panel rendered in a portal. It flips above when there is no room below; Esc and outside press close it.' } } },
} satisfies Meta<typeof Popover>;
export default meta;
type S = StoryObj<typeof meta>;

function Demo({ align, matchWidth }: { align?: 'start' | 'end'; matchWidth?: boolean }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <div style={{ padding: 24, display: 'flex', justifyContent: align === 'end' ? 'flex-end' : 'flex-start' }}>
      <Button ref={ref} variant="tinted" onClick={() => setOpen((o) => !o)}>Toggle popover</Button>
      <Popover open={open} onClose={() => setOpen(false)} anchor={ref} align={align} matchWidth={matchWidth} role="menu">
        <Cell onClick={() => setOpen(false)}>Rename</Cell>
        <Cell onClick={() => setOpen(false)}>Duplicate</Cell>
      </Popover>
    </div>
  );
}
export const Default: S = { render: (a) => <Demo align={a.align} matchWidth={a.matchWidth} /> };
export const AlignEnd: S = { args: { align: 'end' }, render: (a) => <Demo align={a.align} matchWidth={a.matchWidth} /> };
export const MatchWidth: S = { args: { matchWidth: true }, render: (a) => <Demo align={a.align} matchWidth={a.matchWidth} /> };
