import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Alert, AppShell, Avatar, Button, Cell, IconButton, Input, List, PageHeader, Section, Sidebar } from '../../src';
import { Cabinet, Dot } from '../fixtures';

/** Retensy cabinet shell: AppShell with Sidebar (sections, rail, groups, panel), top bar and content. */
const meta: Meta = {
  title: 'Patterns/Cabinet shell',
  parameters: { layout: 'fullscreen', docs: { description: { component: 'AppShell with a Sidebar in its section, custom-icon, rail and grouped variants, plus a top bar and cabinet content.' } } },
};
export default meta;
type S = StoryObj;

export const Phone: S = { render: () => <Cabinet /> };
export const Desktop: S = { render: () => <Cabinet /> };
export const DrawerOpen: S = { render: () => <Cabinet navOpen /> };

export const CustomIconsAndPanel: S = {
  render: () => (
    <AppShell
      linkComponent={({ children, ...p }) => <a {...p} data-routed="1">{children}</a>}
      sidebar={
        <Sidebar value="inbox" header={<span>Retensy</span>}
          sections={[{ items: [{ value: 'inbox', label: 'Inbox', icon: <Dot />, dot: true }, { value: 'tasks', label: 'Tasks', icon: 'check', badge: 4 }, { value: 'docs', label: 'Docs', icon: 'copy', href: '#docs' }] }]}
          panel={<List><Section header="Recent chats"><Cell subtitle="2 min ago">Maria K.</Cell><Cell subtitle="1 h ago">Alex P.</Cell><Cell subtitle="Yesterday">Support</Cell></Section></List>} />
      }
      topbar={<PageHeader title="Inbox" actions={<IconButton icon="search" label="Search" />} />}>
      <div className="sb-cab"><Alert tone="info">The sidebar shows custom icons, a dot badge, a link component and a contextual panel.</Alert></div>
    </AppShell>
  ),
};

export const RailGroups: S = {
  render: () => {
    const [v, setV] = useState('inbox');
    return (
      <AppShell
        sidebar={
          <Sidebar variant="rail" value={v} onChange={setV} header={<Avatar name="Ann Lee" size={36} />}
            groups={[
              { value: 'work', label: 'Work', icon: 'chat', items: [
                { value: 'inbox', label: 'Inbox', icon: 'chat' },
                { value: 'projects', label: 'Projects', icon: 'check', badge: 2, children: [{ value: 'p-web', label: 'Website' }, { value: 'p-app', label: 'Mobile app' }, { value: 'p-old', label: 'Archive' }] },
              ] },
              { value: 'admin', label: 'Admin', icon: 'settings', items: [{ value: 'users', label: 'Users', icon: 'user' }] },
            ]} />
        }
        topbar={<PageHeader title="Projects" />}>
        <div className="sb-cab"><Alert tone="info">Expandable group inside the rail panel. Collapse the rail: the panel becomes a flyout, the group still expands inline and picking a leaf closes it.</Alert></div>
      </AppShell>
    );
  },
};

export const Rail: S = {
  render: () => (
    <AppShell
      sidebar={
        <Sidebar variant="rail" value="inbox" header={<Avatar name="Ann Lee" size={36} />}
          search={<Input aria-label="Search" placeholder="Search" />}
          groups={[
            { value: 'work', label: 'Work', icon: 'chat', items: [{ value: 'inbox', label: 'Inbox', icon: 'chat', description: 'All conversations' }, { value: 'tasks', label: 'Tasks', icon: 'check', badge: 4 }] },
            { value: 'admin', label: 'Admin', icon: 'settings', dot: true, items: [{ value: 'users', label: 'Users', icon: 'user' }] },
          ]}
          railFooter={<IconButton icon="info" label="Help" />}
          footer={<Alert tone="info">Follow our channel</Alert>} />
      }
      topbar={<PageHeader title="Inbox" actions={<Button loading>Saving</Button>} />}>
      <div className="sb-cab"><Alert tone="info">Rail + panel sidebar.</Alert></div>
    </AppShell>
  ),
};
