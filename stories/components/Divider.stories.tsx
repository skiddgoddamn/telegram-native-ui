import type { Meta, StoryObj } from '@storybook/react-vite';
import { Divider } from '../../src';

const meta = {
  title: 'Components/Divider',
  component: Divider,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: 'Thin horizontal rule (`<hr>`) in the theme separator color. Accepts any native hr attribute.' } } },
} satisfies Meta<typeof Divider>;
export default meta;
type S = StoryObj<typeof meta>;

export const Default: S = { render: (a) => <div style={{ padding: 16 }}><p>Above</p><Divider {...a} /><p>Below</p></div> };
