import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppShell, Page, Sidebar, SidebarUser } from '../../src';

const sections = [{ title: 'Main', items: [{ value: 'home', label: 'Home', icon: 'home' }, { value: 'settings', label: 'Settings', icon: 'settings' }] }];

const meta = {
  title: 'Components/SidebarUser',
  component: SidebarUser,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen', docs: { description: { component: 'Account row for the Sidebar footer: avatar, name, hint line. Text hides in the icon-only rail.' } } },
} satisfies Meta<typeof SidebarUser>;
export default meta;
type S = StoryObj<typeof meta>;

export const InSidebar: S = {
  args: { name: 'ilya@example.com', subtitle: 'Administrator', href: '#' },
  render: (a) => (
    <AppShell sidebar={<Sidebar value="home" sections={sections} footer={<SidebarUser {...a} />} />}><Page><p>Content</p></Page></AppShell>
  ),
};
