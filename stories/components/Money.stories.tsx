import type { Meta, StoryObj } from '@storybook/react-vite';
import { BalanceHeader, Button } from '../../src';

const meta = {
  title: 'Components/Money',
  component: BalanceHeader,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen', docs: { description: { component: 'Balance card plus the money buttons: stars, premium (blue-teal gradient) and the shine sweep, all via className on Button.' } } },
  args: { label: 'Balance', amount: '1 250', currency: 'Stars', fiat: '$19.99' },
} satisfies Meta<typeof BalanceHeader>;
export default meta;
type S = StoryObj<typeof meta>;

export const Balance: S = { render: (args) => <div className="sb-pad"><BalanceHeader {...args} /></div> };
export const Buttons: S = {
  render: () => (
    <div className="sb-pad" style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 360 }}>
      <Button className="tnu-btn--stars tnu-btn--shine" stretched>Top up</Button>
      <Button className="tnu-btn--premium tnu-btn--shine" stretched>Go premium</Button>
    </div>
  ),
};
