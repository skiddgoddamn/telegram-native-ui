import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppRoot, Button, Cell, Chip, ChipGroup, DateField, Textarea, Input, Page, Section, Switch, TabBar, VerifiedBadge } from '../../src';

const meta = { title: 'Foundations/Soft variant', parameters: { docs: { description: { component: '`<AppRoot variant="soft">`: rounded, airy look with gradient pill buttons derived from the theme button and accent colors. Opt-in; the default look is unchanged.' } } } } satisfies Meta;
export default meta;
type S = StoryObj<typeof meta>;

function Demo({ scheme }: { scheme: 'light' | 'dark' }) {
  return (
    <AppRoot variant="soft" scheme={scheme} syncBars={false} style={{ padding: 16, minHeight: 0, flex: 1 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Section header="Account">
          <Cell subtitle="Verified issuer">Gram Wallet <VerifiedBadge /></Cell>
          <Cell subtitle="Theme, language">Settings</Cell>
        </Section>
        <Input placeholder="Search" />
        <div style={{ display: 'flex', gap: 8 }}><Chip selected>All</Chip><Chip>Pending</Chip></div>
        <div style={{ display: 'flex', gap: 8 }}><Button>Continue</Button><Button variant="tinted">Later</Button></div>
        <TabBar value="a" onChange={() => {}} options={[{ value: 'a', label: 'Home', icon: 'home' }, { value: 'b', label: 'Chats', icon: 'chat' }]} />
      </div>
    </AppRoot>
  );
}
export const LightAndDark: S = { render: () => <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}><Demo scheme="light" /><Demo scheme="dark" /></div> };

/** Selected chip keeps its fill, Switch row inside a Section is padded, tab bar sticks to the bottom of a short page. */
export const ShortPage: S = { render: () => (
  <AppRoot variant="soft" syncBars={false}><Page>
    <Section header="Filters"><Switch showLabel label="Show online only" checked onChange={() => {}} /></Section>
    <div style={{ display: 'flex', gap: 8 }}><Chip selected>All</Chip><Chip>Nearby</Chip></div>
    <TabBar value="a" onChange={() => {}} options={[{ value: 'a', label: 'Home', icon: 'home' }, { value: 'b', label: 'Chats', icon: 'chat' }]} />
  </Page></AppRoot>
) };

/** Opt-in `Section padded`: fields, chip groups (`ChipGroup showLabel`) and plain content get the Cell inset instead of sitting flush against the card edge. */
export const FormInPaddedSection: S = { render: () => (
  <AppRoot syncBars={false}><Page>
    <Section header="Booking" padded>
      <Input label="Name" placeholder="Your name" />
      <DateField label="Date" value="" onChange={() => {}} />
      <ChipGroup showLabel label="Kind" options={[{ value: 'a', label: 'One-way' }, { value: 'b', label: 'Round trip' }]} value="a" onChange={() => {}} />
      <Textarea label="Notes" placeholder="Anything else" />
    </Section>
  </Page></AppRoot>
) };
