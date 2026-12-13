import { useEffect, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { TelegramThemeBridge, THEME_VARS } from '../../src';

const meta = {
  title: 'Components/TelegramThemeBridge',
  component: TelegramThemeBridge,
  tags: ['autodocs'],
  args: { scheme: 'auto', platform: 'ios', ensureContrast: false },
  argTypes: {
    scheme: { control: 'inline-radio', options: ['light', 'dark', 'auto'] },
    platform: { control: 'select', options: ['ios', 'android', 'tdesktop', 'web'] },
    ensureContrast: { control: 'boolean' }, syncBars: { control: 'boolean' },
    target: { control: false }, overrides: { control: 'object' },
  },
  parameters: { docs: { description: { component: 'Mirrors Telegram theme and safe-area variables onto the document root for code outside any AppRoot. Renders nothing; the table shows the live --tg-* values.' } } },
} satisfies Meta<typeof TelegramThemeBridge>;
export default meta;
type S = StoryObj<typeof meta>;

function Vars() {
  const [, tick] = useState(0);
  useEffect(() => { const t = setInterval(() => tick((n) => n + 1), 500); return () => clearInterval(t); }, []);
  const cs = getComputedStyle(document.documentElement);
  return (
    <table style={{ fontSize: 12, fontFamily: 'monospace' }}><tbody>
      {[...new Set(Object.values(THEME_VARS))].map((v) => <tr key={v}><td>{v}</td><td>{cs.getPropertyValue(v) || '(unset)'}</td><td><i aria-hidden="true" style={{ display: 'inline-block', width: 14, height: 14, background: `var(${v})`, border: '1px solid #8888' }}>{' '}</i></td></tr>)}
    </tbody></table>
  );
}
export const Default: S = { render: (a) => <div style={{ padding: 16 }}><TelegramThemeBridge {...a} /><Vars /></div> };
export const Dark: S = { ...Default, args: { scheme: 'dark' } };
