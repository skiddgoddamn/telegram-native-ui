import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, ToastList, ToastProvider, useToast, type ToastItem, type ToastOptions } from '../../src';

type Args = Omit<ToastOptions, 'action'> & { actionLabel?: string };
type S = StoryObj<Args>;
function Trigger(o: ToastOptions) {
  const { show } = useToast();
  return <Button variant="tinted" onClick={() => show({ ...o, action: o.action ? { label: o.action.label, onClick: () => {} } : undefined })}>Show toast</Button>;
}

const meta = {
  title: 'Components/Toast',
  component: ToastProvider,
  tags: ['autodocs'],
  args: { text: 'Saved', tone: 'default', duration: 3000, dismissible: false },
  argTypes: {
    text: { control: 'text' },
    tone: { control: 'select', options: ['default', 'success', 'error', 'info', 'warning'] },
    duration: { control: 'number', description: 'Milliseconds; 0 keeps it until dismissed.' },
    dismissible: { control: 'boolean' },
    actionLabel: { control: 'text', description: 'Adds an inline action (e.g. Undo).' },
    icon: { control: 'text' },
    children: { control: false },
  },
  parameters: { docs: { description: { component: 'ToastProvider owns the toast stack and useToast().show queues toasts with haptics; identical consecutive toasts replace each other. ToastList is the rendered stack, exported for custom hosts.' } } },
} satisfies Meta<Record<string, unknown>>;
export default meta;


const render = ({ actionLabel, ...o }: Args) => <ToastProvider><div style={{ padding: 16 }}><Trigger {...o} action={actionLabel ? { label: actionLabel, onClick: () => {} } : undefined} /></div></ToastProvider>;
export const Default: S = { render };
export const Tones: S = {
  render: () => <ToastProvider><div style={{ padding: 16, display: 'flex', gap: 8, flexWrap: 'wrap' }}>{(['success', 'error', 'info', 'warning'] as const).map((t) => <Trigger key={t} text={`${t} toast`} tone={t} />)}</div></ToastProvider>,
};
export const WithAction: S = { args: { text: 'Message deleted', actionLabel: 'Undo' }, render };
export const Sticky: S = { args: { text: 'Stays until dismissed', duration: 0, dismissible: true }, render };
export const StaticList: S = {
  name: 'ToastList (static)',
  render: () => {
    const [items, setItems] = useState<ToastItem[]>([{ id: 1, text: 'Saved', tone: 'success' }, { id: 2, text: 'Network error', tone: 'error', dismissible: true }]);
    return <ToastList items={items} dismiss={(id) => setItems((l) => l.filter((x) => x.id !== id))} />;
  },
};
