import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect } from 'react';
import { Page, dialog } from '../../src';

type Args = { text: string; title: string; okLabel: string };
const meta: Meta<Args> = {
  title: 'Components/Dialog',
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen', docs: { description: { component: 'Imperative dialog.alert/confirm/prompt API: opens without any provider and resolves with the answer.' } } },
  args: { text: 'Name of the new segment', title: 'New segment', okLabel: 'Create' },
  argTypes: { text: { control: 'text' }, title: { control: 'text' }, okLabel: { control: 'text' } },
};
export default meta;
type S = StoryObj<Args>;

export const PromptOpen: S = {
  render: (args) => {
    useEffect(() => { void dialog.prompt(args.text, { title: args.title, inputLabel: 'Segment name', placeholder: 'e.g. VIP clients', okLabel: args.okLabel }); }, [args.text, args.title, args.okLabel]);
    return <Page><div className="sb-pad"><p>Imperative dialog.prompt() opened on mount, without any provider.</p></div></Page>;
  },
};
