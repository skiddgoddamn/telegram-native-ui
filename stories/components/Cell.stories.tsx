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

export const OutlineChoice: S = {
  render: () => (
    <List>
      <Section header="Payment method" variant="outline" role="radiogroup">
        <Cell selected subtitle="Through your bank app" onClick={() => {}}>Instant payment</Cell>
        <Cell selected={false} subtitle="Visa, Mastercard" onClick={() => {}}>Bank card</Cell>
      </Section>
    </List>
  ),
};
