import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, Checklist, ChecklistItem, CopyField, MetaList, ProgressBar, Section } from '../../src';

const meta = {
  title: 'Components/CopyField, MetaList, Checklist',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: '`CopyField`: a read-only value with Copy inside the field. `MetaList`: inline facts that wrap without a leading dot. `Checklist`: setup steps with a done mark and an action.' } } },
} satisfies Meta;
export default meta;
type S = StoryObj<typeof meta>;

export const CopyFields: S = {
  render: () => (
    <div style={{ display: 'grid', gap: 16, padding: 16, maxWidth: 420 }}>
      <CopyField label="Server address" value="https://bots.example.test/mcp" hint="Paste it into the app as a custom connector." mono />
      <CopyField label="Your link" value="https://example.test/?ref=a-very-long-partner-nickname-that-does-not-fit-on-a-phone" copyLabel="Copy" copiedLabel="Copied" />
    </div>
  ),
};

export const Meta_: S = {
  name: 'MetaList',
  render: () => (
    <div style={{ display: 'grid', gap: 16, padding: 16 }}>
      {[520, 260, 150].map((w) => (
        <div key={w} style={{ width: w, border: '1px dashed var(--tnu-hint)', padding: 8 }}>
          <MetaList><span>Sent 1 200 of 4 200</span><span style={{ color: 'var(--tg-destructive)' }}>12 not delivered</span><span>4 blocked</span></MetaList>
        </div>
      ))}
    </div>
  ),
};

export const FirstSteps: S = {
  render: () => (
    <div style={{ padding: 16, maxWidth: 560 }}>
      <Section header="First steps after launch">
        <Checklist label="First steps after launch">
          <ChecklistItem done title="Share the bot link" />
          <ChecklistItem title="Get the first 100 subscribers" action={<Button size="s" variant="tinted">Sources and links</Button>}>
            <ProgressBar label="Subscribers" labelHidden value={64} max={100} valueText="64 / 100" />
          </ChecklistItem>
          <ChecklistItem title="Send the first broadcast" description="Up to 50 recipients on the free plan." action={<Button size="s">New broadcast</Button>} />
        </Checklist>
      </Section>
    </div>
  ),
};
