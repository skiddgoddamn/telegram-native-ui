import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar, Cell, Icon, List, Page, ProgressBar, SearchField, Section, SegmentedControl, Switch } from '../src';

const meta: Meta = { title: 'Patterns/BotFather', parameters: { layout: 'fullscreen' } };
export default meta;
type S = StoryObj;

const bots = Array.from({ length: 9 }, (_, i) => ({ name: `Sample Bot ${i + 1}`, user: `@sample_${i + 1}_bot` }));

/** The default look is Telegram's BotFather Mini App: intro, search, a section title and a flat list with 1px gap separators. */
function Home() {
  const [q, setQ] = useState('');
  return (
    <Page>
      <List>
        <div className="sb-intro">
          <Avatar name="BotFather" size={72} />
          <h1>BotFather</h1>
          <p>BotFather is the one bot to rule them all. Use it to create new bot accounts and manage your existing bots. <a href="#more">Learn more</a></p>
        </div>
        <SearchField value={q} onChange={setQ} />
        <Section header="My bots">
          <Cell before={<svg width="32" height="24" viewBox="0 0 32 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="sb-accent" aria-hidden="true"><circle cx="13" cy="12" r="10" /><path d="M13 7.5v9M8.5 12h9" /></svg>} onClick={() => {}}><span className="sb-accent">Create a New Bot</span></Cell>
          {bots.filter((b) => b.name.toLowerCase().includes(q.toLowerCase())).map((b) => <Cell key={b.user} before={<Avatar name={b.name} size={34} />} subtitle={b.user} chevron onClick={() => {}}>{b.name}</Cell>)}
        </Section>
      </List>
    </Page>
  );
}
export const BotList: S = { render: () => <Home /> };

function Settings() {
  const [a, setA] = useState(true), [b, setB] = useState(false);
  return (
    <Page>
      <List>
        <Section header="Settings" footer="Toggles are 36x20 and red when off, like BotFather.">
          <Cell after={<Switch inline label="Inline mode" checked={a} onChange={setA} />}>Inline mode</Cell>
          <Cell after={<Switch inline label="Join groups" checked={b} onChange={setB} />}>Join groups</Cell>
          <Cell accent before={<Icon name="plus" size={20} />} onClick={() => {}}>Create a new bot</Cell>
          <Cell chevron onClick={() => {}} subtitle="Edit the bot description">Description</Cell>
          <Cell destructive onClick={() => {}}>Delete bot</Cell>
        </Section>
      </List>
    </Page>
  );
}
export const SettingsList: S = { render: () => <Settings /> };

const AGENTS = [{ name: 'Claude', hue: 1 }, { name: 'Codex', hue: 2, initials: 'Cx' }, { name: 'Gemini', hue: 5 }, { name: 'Copilot', hue: 6, initials: 'Co' }] as const;
export const AvatarHues: S = {
  render: () => (
    <Page>
      <List>
        <Section header="Avatar hue and initials" footer="Names that hash alike get fixed colors and own letters.">
          {AGENTS.map((a) => <Cell key={a.name} before={<Avatar name={a.name} size={34} hue={a.hue} initials={'initials' in a ? a.initials : undefined} />}>{a.name}</Cell>)}
        </Section>
      </List>
    </Page>
  ),
};

/** Controls placed straight in a section card: segmented control with card gutters, a limit bar joined to its cell (no separator), bar rows with an absolute value, inline switches (neutral off). */
function CardControls() {
  const [r, setR] = useState('7'); const [m, setM] = useState('acc'); const [on, setOn] = useState(false);
  const rows = [['5 Dec', 7], ['6 Dec', 14], ['7 Dec', 8], ['8 Dec', 1040]] as const;
  const max = Math.max(...rows.map((x) => x[1]));
  return (
    <Page>
      <List>
        <Section header="New per day">
          <SegmentedControl label="Range" value={r} onChange={setR} options={[{ value: '7', label: '7 days' }, { value: '30', label: '30 days' }]} />
          {rows.map(([d, v]) => <ProgressBar key={d} label={d} value={v} max={max} valueText={v.toLocaleString('ru-RU')} />)}
        </Section>
        <Section header="Sign-in method"><SegmentedControl label="Method" value={m} onChange={setM} options={[{ value: 'acc', label: 'Account' }, { value: 'key', label: 'API key' }, { value: 'loc', label: 'Local' }]} /></Section>
        <Section footer="Resets in 10 days">
          <Cell subtitle="333 of 333 min left">Voice input</Cell>
          <ProgressBar label="Voice input" labelHidden value={10} />
        </Section>
        <Section>
          <Cell after={<Switch inline label="Open in VS Code" checked={on} onChange={setOn} />}>Open in VS Code</Cell>
          <Cell chevron after="412">Users</Cell>
        </Section>
      </List>
    </Page>
  );
}
export const CardControlsStory: S = { name: 'Card controls', render: () => <CardControls /> };
