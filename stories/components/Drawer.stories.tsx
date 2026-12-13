import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppRoot, Button, Cell, Drawer, InlineEdit, List, Page, Section } from '../../src';

const meta = {
  title: 'Components/Drawer',
  component: Drawer,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen', docs: { description: { component: 'Side panel with a focus trap, Esc/backdrop close, a sticky title and an optional footer; on phones it can dock to the bottom as a sheet.' } } },
  args: { open: true, onClose: () => {}, title: 'Client details', children: null },
  argTypes: {
    open: { control: 'boolean' },
    title: { control: 'text' },
    side: { control: 'select', options: ['start', 'end'] },
    width: { control: 'text' },
    sheetOnPhone: { control: 'boolean' },
  },
} satisfies Meta<typeof Drawer>;
export default meta;
type S = StoryObj<typeof meta>;

export const Default: S = {
  render: (args) => (
    <Page>
      <Drawer {...args} footer={<><Button variant="tinted">Cancel</Button><Button>Save</Button></>}>
        <List><Section header="Profile"><Cell subtitle="Pro plan">Client 3</Cell><Cell subtitle="Telegram">Channel</Cell></Section></List>
        <InlineEdit label="Note" value="Prefers evening calls" onSave={() => {}} />
      </Drawer>
    </Page>
  ),
};

export const SheetOnPhone: S = {
  args: { sheetOnPhone: true },
  parameters: { viewport: { defaultViewport: 'mobile1' } },
  render: (args) => (
    <AppRoot>
      <Drawer {...args} footer={<><Button variant="tinted">Cancel</Button><Button>Save</Button></>}>
        <Section header="Contact"><Cell>Anna</Cell><Cell>anna@example.com</Cell></Section>
      </Drawer>
    </AppRoot>
  ),
};
