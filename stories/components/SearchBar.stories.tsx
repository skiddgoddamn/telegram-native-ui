import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { AppRoot, IconButton, SearchBar } from '../../src';

const meta = {
  title: 'Components/SearchBar',
  component: SearchBar,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen', docs: { description: { component: 'One toolbar scheme: the search grows, icon actions on the right share its height, fill and radius.' } } },
  args: { value: '', onChange: () => {}, placeholder: 'Search sections', label: 'Search' },
  argTypes: { placeholder: { control: 'text' }, label: { control: 'text' }, clearLabel: { control: 'text' } },
} satisfies Meta<typeof SearchBar>;
export default meta;
type S = StoryObj<typeof meta>;

export const WithAction: S = {
  render: (args) => {
    const [q, setQ] = useState('');
    return (
      <AppRoot appearance="cabinet" style={{ padding: 16, maxWidth: 520 }}>
        <SearchBar {...args} value={q} onChange={setQ} actions={<IconButton icon="plus" label="Add section" variant="field" />} />
      </AppRoot>
    );
  },
};
