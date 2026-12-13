import type { Meta, StoryObj } from '@storybook/react-vite';
import { SessionListHeader, SessionRow, SessionRowSkeleton, type SessionItem, type SessionProject } from '../../src';

const NOW = new Date(2026, 11, 9, 15, 0).getTime();
const item: SessionItem = { id: '1', title: 'Refactor billing module', preview: 'Tests pass, ready for review', at: new Date(2026, 11, 9, 14, 40).getTime(), unread: 2 };
const projects: SessionProject[] = [{ id: 'api', name: 'api', path: 'D:/work/shop/api' }, { id: 'web', name: 'web', path: 'D:/work/shop/web' }];

const meta = {
  title: 'Components/SessionRow',
  component: SessionRow,
  tags: ['autodocs'],
  args: { session: item, now: NOW, density: 'comfortable', selected: false },
  argTypes: {
    density: { control: 'inline-radio', options: ['comfortable', 'compact'] },
    selected: { control: 'boolean' },
    projectName: { control: 'text' }, locale: { control: 'text' },
    session: { control: 'object' }, onSelect: { action: 'select' }, onMore: { action: 'more' },
    now: { control: false }, labels: { control: false }, className: { control: false },
  },
  decorators: [(S) => <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}><S /></ul>],
  parameters: { docs: { description: { component: 'One session in a chat-list style list: avatar, title, preview, time and state. Long press, right click or the hover button calls onMore. SessionRowSkeleton and SessionListHeader are covered below.' } } },
} satisfies Meta<typeof SessionRow>;
export default meta;
type S = StoryObj<typeof meta>;

export const Default: S = {};
export const Running: S = { args: { session: { ...item, state: 'running', timeLabel: 'now' } } };
export const Attention: S = { args: { session: { ...item, state: 'attention' } } };
export const Done: S = { args: { session: { ...item, state: 'done' } } };
export const Failed: S = { args: { session: { ...item, state: 'error' } } };
export const Selected: S = { args: { selected: true } };
export const Compact: S = { args: { density: 'compact' } };
export const WithProject: S = { args: { projectName: 'api' } };
export const Skeleton: S = { render: () => <>{[0, 1, 2].map((i) => <SessionRowSkeleton key={i} i={i} />)}</> };
export const Header: S = {
  render: () => <SessionListHeader projects={projects} projectId={null} query="" onProjectChange={() => {}} onQueryChange={() => {}} onNewSession={() => {}} />,
  decorators: [(S) => <div><S /></div>],
};
