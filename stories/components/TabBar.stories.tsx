import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Page, TabBar } from '../../src';

const meta: Meta = { title: 'Components/TabBar', parameters: { layout: 'fullscreen' } };
export default meta;

function Demo({ n }: { n: 4 | 5 }) {
  const [tab, setTab] = useState('home');
  const all = [
    { value: 'home', label: 'Home', icon: 'home' },
    { value: 'plans', label: 'Plans', icon: 'wallet' },
    { value: 'support', label: 'Support', icon: 'chat', badge: 2 },
    { value: 'account', label: 'Account', icon: 'user' },
    { value: 'admin', label: 'Admin', icon: 'settings' },
  ].slice(0, n);
  return (
    <Page>
      <div style={{ height: 900, padding: 16 }}>Scroll content goes under the floating bar</div>
      <TabBar value={tab} onChange={setTab} options={all} />
    </Page>
  );
}
export const Four: StoryObj = { render: () => <Demo n={4} /> };
export const Five: StoryObj = { render: () => <Demo n={5} /> };
