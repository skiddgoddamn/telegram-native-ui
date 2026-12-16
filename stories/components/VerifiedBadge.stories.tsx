import type { Meta, StoryObj } from '@storybook/react-vite';
import { VerifiedBadge } from '../../src';

const meta = {
  title: 'Components/VerifiedBadge', component: VerifiedBadge, tags: ['autodocs'], args: { size: 16, label: 'Verified' },
  argTypes: { size: { control: 'number' }, label: { control: 'text' } },
} satisfies Meta<typeof VerifiedBadge>;
export default meta;
type S = StoryObj<typeof meta>;
export const Default: S = {};
export const Sizes: S = { render: (a) => <div style={{ display: 'flex', gap: 12, alignItems: 'center', padding: 16 }}>{[14, 16, 20, 28, 40].map((s) => <VerifiedBadge key={s} {...a} size={s} />)}</div> };
export const InlineWithName: S = { render: (a) => <p style={{ padding: 16, fontWeight: 600 }}>Telegram <VerifiedBadge {...a} /></p> };
