import type { Meta, StoryObj } from '@storybook/react-vite';
import { ICON_NAMES, Icon } from '../../src';

const meta = {
  title: 'Components/ICON',
  component: Icon,
  tags: ['autodocs'],
  args: { name: 'check', size: 24 },
  argTypes: {
    name: { control: 'select', options: ICON_NAMES },
    size: { control: { type: 'number', min: 12, max: 64 } },
    strokeWidth: { control: { type: 'number', min: 1, max: 3, step: 0.2 } },
  },
  parameters: { docs: { description: { component: 'Built-in stroke icon set. The path map is internal; use Icon with a name from ICON_NAMES. Gallery lists every key.' } } },
} satisfies Meta<typeof Icon>;
export default meta;
type S = StoryObj<typeof meta>;

export const Default: S = {};
export const Gallery: S = {
  render: (a) => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(96px, 1fr))', gap: 12, padding: 16 }}>
      {ICON_NAMES.map((n) => <div key={n} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, fontSize: 11 }}><Icon name={n} size={a.size} strokeWidth={a.strokeWidth} /><span>{n}</span></div>)}
    </div>
  ),
};
