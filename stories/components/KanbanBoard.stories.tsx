import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button, Page } from '../../src';
import { KanbanBoard } from '../../src/data';

type Deal = { id: string; name: string; sum: string; owner: string };
const DEAL_COLS = [
  { id: 'new', title: 'New', tone: 'accent' as const, items: [{ id: '1', name: 'Website redesign', sum: '$4,800', owner: 'Ann' }, { id: '2', name: 'Support plan', sum: '$900', owner: 'Max' }] },
  { id: 'talk', title: 'Negotiation', tone: 'warning' as const, items: [{ id: '3', name: 'CRM rollout', sum: '$12,000', owner: 'Ann' }] },
  { id: 'won', title: 'Won', tone: 'success' as const, items: [] as Deal[] },
];

type Args = { label: string };
const meta: Meta<Args> = {
  title: 'Components/KanbanBoard',
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen', docs: { description: { component: 'Board of columns with draggable cards, column tones, subtitles and footers.' } } },
  args: { label: 'Deals' },
  argTypes: { label: { control: 'text' } },
};
export default meta;
type S = StoryObj<Args>;

export const Default: S = {
  render: (args) => {
    const [cols, setCols] = useState(DEAL_COLS);
    return (
      <Page>
        <KanbanBoard label={args.label} columns={cols.map((c) => ({ ...c, subtitle: `${c.items.length} deals` }))} getId={(d: Deal) => d.id} onCardClick={() => {}}
          onMove={({ id, from, to }) => setCols((cs) => { const item = cs.find((c) => c.id === from)?.items.find((d) => d.id === id); return item ? cs.map((c) => c.id === from ? { ...c, items: c.items.filter((d) => d.id !== id) } : c.id === to ? { ...c, items: [...c.items, item] } : c) : cs; })}
          renderCard={(d: Deal) => <><strong>{d.name}</strong><p className="sb-h1">{d.sum} · {d.owner}</p></>} renderColumnFooter={() => <Button variant="plain" size="s" stretched>Add deal</Button>} />
      </Page>
    );
  },
};
