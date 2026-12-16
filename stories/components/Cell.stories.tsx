import type { Meta, StoryObj } from '@storybook/react-vite';
import { Cell, List, Section } from '../../src';

const meta = {
  title: 'Components/Cell',
  component: Cell,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: 'List row. With `href` it is a link; `target="_blank"` adds `rel="noopener noreferrer"` automatically.' } } },
} satisfies Meta<typeof Cell>;
export default meta;
type S = StoryObj<typeof meta>;

export const ExternalLinks: S = {
  render: () => (
    <List>
      <Section header="Documents">
        <Cell href="https://example.com/privacy.pdf" target="_blank" chevron>Privacy policy</Cell>
        <Cell href="mailto:team@example.com">team@example.com</Cell>
      </Section>
    </List>
  ),
};
