import type { Meta, StoryObj } from '@storybook/react-vite';
import { AddTile, CardGrid, Page } from '../../src';

const meta = {
  title: 'Components/AddTile',
  component: AddTile,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen', docs: { description: { component: 'The "+ Add ..." tile that goes first in a list or grid instead of a header button. With `onFiles` it is also a drop zone.' } } },
  args: { title: 'Add a bot', hint: 'Paste the token from BotFather' },
} satisfies Meta<typeof AddTile>;
export default meta;
type S = StoryObj<typeof meta>;

export const Variants: S = {
  globals: { appearance: 'cabinet' },
  render: () => (
    <Page><div className="sb-pad sb-stack">
      <CardGrid>
        <AddTile title="Add a bot" hint="Paste the token from BotFather" onClick={() => {}} />
        <AddTile title="Add a file" hint="or drop it here" dropTitle="Release to upload" multiple onFiles={() => {}} />
        <AddTile title="Uploading" hint="2 files left" busy onClick={() => {}} />
        <AddTile title="Plan limit reached" disabled />
      </CardGrid>
      <AddTile layout="row" title="Add a consultant" hint="Answers from your knowledge base" onClick={() => {}} />
      <CardGrid><AddTile hero title="Add your first bot" hint="It takes a minute" onClick={() => {}} /></CardGrid>
    </div></Page>
  ),
};
