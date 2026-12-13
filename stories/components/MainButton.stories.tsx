import type { Meta, StoryObj } from '@storybook/react-vite';
import { MainButton, SecondaryButton } from '../../src/hooks';

const meta = {
  title: 'Components/MainButton',
  component: MainButton,
  tags: ['autodocs'],
  args: { text: 'Pay 5 USD', onClick: () => {}, disabled: false, loading: false, visible: true, shine: false },
  argTypes: {
    text: { control: 'text' }, color: { control: 'color' }, textColor: { control: 'color' },
    disabled: { control: 'boolean' }, loading: { control: 'boolean' }, visible: { control: 'boolean' }, shine: { control: 'boolean' },
    onClick: { action: 'click' },
  },
  parameters: { docs: { description: { component: 'Declarative Telegram native main button; renders nothing in the DOM. Storybook mocks the Telegram env and draws the native bottom bar. SecondaryButton has the same props.' } } },
} satisfies Meta<typeof MainButton>;
export default meta;
type S = StoryObj<typeof meta>;

const note = <p style={{ padding: 16 }}>The button is drawn by the native bar at the bottom of the preview, not in this area.</p>;
export const Default: S = { render: (a) => <>{note}<MainButton {...a} /></> };
export const Loading: S = { args: { loading: true }, render: Default.render };
export const Disabled: S = { args: { disabled: true }, render: Default.render };
export const WithSecondary: S = { render: (a) => <>{note}<MainButton {...a} /><SecondaryButton text="Cancel" onClick={() => {}} /></> };
