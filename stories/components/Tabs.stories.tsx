import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Page, Tabs } from '../../src';

const OPTS = [{ value: 'all', label: 'All conversations' }, { value: 'new', label: 'New', badge: 7 }, { value: 'mine', label: 'Assigned to me', dot: true }, { value: 'closed', label: 'Closed this month' }, { value: 'spam', label: 'Spam and blocked' }];

const meta = {
  title: 'Components/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen', docs: { description: { component: 'Tab bar: underline (cabinet default) or filled pills; `wrap` lays long labels on several lines instead of clipping.' } } },
  args: { label: 'Inbox', value: 'all', onChange: () => {}, options: OPTS.slice(0, 3), variant: 'underline', wrap: false, scrollable: false },
  argTypes: {
    label: { control: 'text' },
    variant: { control: 'select', options: ['underline', 'pills', 'glass'] },
    wrap: { control: 'boolean' },
    scrollable: { control: 'boolean' },
  },
} satisfies Meta<typeof Tabs>;
export default meta;
type S = StoryObj<typeof meta>;

/** Underline vs filled pills vs wrapped pills. */
export const Variants: S = {
  globals: { appearance: 'cabinet' },
  render: () => {
    const [a, setA] = useState('all'); const [b, setB] = useState('mine'); const [c, setC] = useState('all');
    return (
      <Page><div className="sb-pad sb-stack">
        <Tabs label="Underline" value={a} onChange={setA} options={OPTS.slice(0, 3)} />
        <Tabs label="Pills" variant="pills" value={b} onChange={setB} options={OPTS.slice(0, 3)} />
        <Tabs label="Pills wrapped" variant="pills" wrap value={c} onChange={setC} options={OPTS} />
      </div></Page>
    );
  },
};

/** A leading icon (a kit icon name or any node, e.g. a brand logo) in every variant. */
export const WithIcons: S = {
  globals: { appearance: 'cabinet' },
  render: () => {
    const [v, setV] = useState('chat');
    const opts = [{ value: 'chat', label: 'Chats', icon: 'chat' as const }, { value: 'mail', label: 'Mail', icon: 'mail' as const, badge: 3 }, { value: 'link', label: 'Links', icon: 'link' as const }];
    return (
      <Page><div className="sb-pad sb-stack">
        {(['underline', 'pills', 'glass'] as const).map((x) => <Tabs key={x} label={x} variant={x} value={v} onChange={setV} options={opts} />)}
      </div></Page>
    );
  },
};

export const Playground: S = {
  globals: { appearance: 'cabinet' },
  render: (args) => {
    const [v, setV] = useState(args.value);
    return <Page><div className="sb-pad"><Tabs {...args} value={v} onChange={setV} /></div></Page>;
  },
};

const TOPICS = ['All', 'Relationships', 'Character', 'Love', 'Career', 'Friends', 'Family', 'Fun', 'Values', 'Mind'].map((l, i) => ({ value: l.toLowerCase(), label: l, badge: i === 1 ? 4 : 0 }));
/** Telegram chat-folder bar: `variant="glass" scrollable`, over a picture so the blur shows. */
export const Glass: S = {
  render: () => {
    const [v, setV] = useState('all');
    return <Page><div className="sb-pad" style={{ background: 'linear-gradient(135deg, #6a8dff, #f78fb3)', padding: 16 }}><Tabs variant="glass" scrollable label="Topics" value={v} onChange={setV} options={TOPICS} /></div></Page>;
  },
};

/** A strip below the fold with the last tab active: opening the page must not scroll down to it, only the strip itself moves. */
export const BelowTheFold: S = {
  render: () => {
    const [v, setV] = useState('mind');
    return <Page><div className="sb-pad">Scroll down to the tabs<div style={{ height: '120vh' }} /><Tabs variant="glass" scrollable label="Topics" value={v} onChange={setV} options={TOPICS} /></div></Page>;
  },
};
