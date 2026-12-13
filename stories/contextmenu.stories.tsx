import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar, ChatRow, ContextMenu, FolderTabs, ChatList } from '../src';
import { useState } from 'react';

const meta: Meta = { title: 'Patterns/Chat context menu and folders', parameters: { layout: 'padded' } };
export default meta;

const items = [
  { label: 'Pin', icon: 'star' as const }, { label: 'Mute notifications', icon: 'bell' as const }, { label: 'Mark as unread' },
  { divider: true as const }, { label: 'Delete chat', destructive: true, icon: 'trash' as const },
];

export const ChatListMenu: StoryObj = {
  name: 'Right click or long press a chat',
  render: () => (
    <div style={{ maxWidth: 420 }}>
      {['Anna Lee', 'Design Team', 'Bob'].map((n) => (
        <ContextMenu key={n} label={`${n} actions`} items={items}><ChatRow avatar={<Avatar name={n} size={56} />} title={n} preview="Right click me" time="12:30" onClick={() => {}} /></ContextMenu>
      ))}
    </div>
  ),
};

export const Folders: StoryObj = {
  render: () => {
    const [v, setV] = useState('all');
    return (
      <div style={{ maxWidth: 420 }}>
        <FolderTabs label="Folders" value={v} onChange={setV} folders={[{ value: 'all', label: 'All' }, { value: 'unread', label: 'Unread', badge: 12 }, { value: 'work', label: 'Work', badge: 3 }, { value: 'friends', label: 'Friends', badge: 120, mutedBadge: true }, { value: 'x', label: 'Archive' }]} />
      </div>
    );
  },
};

export const DoodleWallpaper: StoryObj = { render: () => <div style={{ height: 240, maxWidth: 420 }}><ChatList wallpaper="doodle"><div style={{ padding: 16 }}>Messages sit on the SVG doodle wallpaper</div></ChatList></div> };
