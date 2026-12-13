import type { Meta, StoryObj } from '@storybook/react-vite';
import { FieldError } from '../../src';

const meta = {
  title: 'Components/FieldError',
  component: FieldError,
  tags: ['autodocs'],
  args: { id: 'email-err', children: 'Enter a valid e-mail address' },
  argTypes: {
    id: { control: 'text', description: 'Point the control aria-describedby at this id.' },
    children: { control: 'text', description: 'Error text. Empty renders nothing.' },
    className: { control: 'text' },
  },
  parameters: { docs: { description: { component: 'Standalone error line for custom controls. It announces itself with role="alert"; renders nothing when empty.' } } },
} satisfies Meta<typeof FieldError>;
export default meta;
type S = StoryObj<typeof meta>;

export const Default: S = { render: (a) => <div style={{ padding: 16 }}><input aria-describedby={a.id} aria-invalid defaultValue="nope" /><FieldError {...a} /></div> };
export const Empty: S = { args: { children: '' } };
