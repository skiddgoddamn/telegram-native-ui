import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { UploadButton } from '../../src';

const meta = {
  title: 'Components/UploadButton',
  component: UploadButton,
  tags: ['autodocs'],
  args: { children: 'Choose file', onFiles: () => {}, accept: 'image/*,.pdf', multiple: false, disabled: false, buttonVariant: 'tinted', icon: 'paperclip' },
  argTypes: {
    children: { control: 'text' },
    accept: { control: 'text', description: 'Same syntax as input accept.' },
    multiple: { control: 'boolean' },
    disabled: { control: 'boolean' },
    maxSize: { control: 'number', description: 'Largest allowed file in bytes.' },
    buttonVariant: { control: 'select', options: ['filled', 'tinted', 'plain', 'danger', 'success', 'glass'] },
    icon: { control: 'text', description: 'Built-in icon name.' },
    capture: { control: 'select', options: [undefined, true, 'user', 'environment'], description: 'Open the camera on phones.' },
    onFiles: { action: 'files' }, onReject: { action: 'rejected' },
    name: { control: 'text' }, className: { control: 'text' }, hint: { control: false },
  },
  parameters: { docs: { description: { component: 'A button that opens the native file chooser. Shorthand for FilePicker with variant="button"; type, size and count limits are enforced.' } } },
} satisfies Meta<typeof UploadButton>;
export default meta;
type S = StoryObj<typeof meta>;

export const Default: S = {
  render: (a) => {
    const [names, setNames] = useState<string[]>([]);
    return <div style={{ padding: 16 }}><UploadButton {...a} onFiles={(f) => setNames(f.map((x) => x.name))} /><p>{names.length ? names.join(', ') : 'No file chosen'}</p></div>;
  },
};
export const Multiple: S = { args: { multiple: true, children: 'Choose files' } };
export const Filled: S = { args: { buttonVariant: 'filled' } };
export const Disabled: S = { args: { disabled: true } };
export const Camera: S = { args: { accept: 'image/*', capture: 'environment', children: 'Take photo', icon: 'camera' } };
