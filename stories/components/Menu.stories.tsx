import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, Menu, Page } from '../../src';
import { Dot } from '../fixtures';

const meta = {
  title: 'Components/Menu',
  component: Menu,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen', docs: { description: { component: 'Dropdown action menu with arrow-key navigation, type-ahead, dividers, destructive items, hints and links.' } } },
  args: { label: 'Row actions', defaultOpen: true, align: 'start', items: [], trigger: (p) => <Button variant="tinted" {...p}>Actions</Button> },
  argTypes: {
    label: { control: 'text' },
    align: { control: 'select', options: ['start', 'end'] },
    defaultOpen: { control: 'boolean' },
  },
} satisfies Meta<typeof Menu>;
export default meta;
type S = StoryObj<typeof meta>;

export const Open: S = {
  render: (args) => (
    <Page>
      <div className="sb-pad">
        <Menu {...args} items={[{ label: 'Open', icon: 'chevron-right', onSelect() {} }, { label: 'Rename', icon: 'edit', onSelect() {} }, { label: 'Archive', onSelect() {}, disabled: true }, { divider: true }, { label: 'Delete', icon: 'trash', destructive: true, onSelect() {} }]} />
      </div>
    </Page>
  ),
};

export const RichOpen: S = {
  args: { label: 'Rich actions' },
  render: (args) => (
    <Page>
      <div className="sb-pad">
        <Menu {...args} items={[{ label: 'Command palette', icon: <Dot />, hint: '⌘K', onSelect() {} }, { label: 'Open docs', icon: 'share', href: 'https://example.com', target: '_blank' }, { label: 'Rename', icon: 'edit', hint: 'F2', onSelect() {} }, { divider: true }, { label: 'Delete', icon: 'trash', destructive: true, onSelect() {} }]} />
      </div>
    </Page>
  ),
};
