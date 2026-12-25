import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button, IconButton, Input, Modal, Page, PageHeader } from '../../src';

const meta = {
  title: 'Components/Modal',
  component: Modal,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen', docs: { description: { component: 'Centered dialog (or bottom sheet on phones) with focus trap, optional footer and guarded dismissal.' } } },
  args: { open: true, title: 'Edit order', size: 'l', dismissOutside: true, closeButton: true, sheetOnPhone: false, footer: 'Changes are saved when you press Save' },
  argTypes: {
    title: { control: 'text' },
    size: { control: 'select', options: ['s', 'm', 'l', 'full'] },
    dismissible: { control: 'boolean' },
    dismissOutside: { control: 'boolean' },
    closeButton: { control: 'boolean' },
    sheetOnPhone: { control: 'boolean' },
    footer: { control: 'text' },
  },
} satisfies Meta<typeof Modal>;
export default meta;
type S = StoryObj<typeof meta>;

export const Open: S = {
  render: (args) => {
    const [open, setOpen] = useState(args.open);
    return (
      <Page>
        <PageHeader title="Orders" sticky blur align="start" back={{ href: '/', label: 'Home' }} actions={<IconButton icon="more" label="More" />} />
        <div className="sb-pad"><Button onClick={() => setOpen(true)}>Open modal</Button></div>
        <Modal {...args} open={open} onClose={() => setOpen(false)} actions={<><Button variant="plain" onClick={() => setOpen(false)}>Cancel</Button><Button variant="plain" onClick={() => setOpen(false)}>Save</Button></>}>
          <Input label="Customer" defaultValue="Maria K." />
        </Modal>
      </Page>
    );
  },
};

/** Checkout-like sheet: the pay button sits in `footer`, outside the scrolling body, and stays above the on-screen keyboard. */
export const SheetWithPinnedFooter: S = {
  args: { sheetOnPhone: true, title: 'Top up' },
  render: (args) => (
    <Modal {...args} footer={<Button stretched>Pay 990 ₽</Button>} onClose={() => {}}>
      {Array.from({ length: 8 }, (_, i) => <Input key={i} label={`Field ${i + 1}`} />)}
    </Modal>
  ),
};
