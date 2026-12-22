import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppRoot, Button, ChipGroup, DateWheels, FilePicker, PhotoGridEditor, EmptyState, ErrorState, Input, Page, ProfileDeck, SegmentedControl, Section } from '../../src';
import { StatCard, StatGrid } from '../../src/data';

const meta = { title: 'Foundations/Soft variant gaps', parameters: { layout: 'fullscreen' } } satisfies Meta;
export default meta;
type S = StoryObj<typeof meta>;

export const FullScreenStates: S = { render: () => (
  <AppRoot variant="soft" syncBars={false}><Page>
    <EmptyState fill icon="search" title="Nobody here yet" description="Come back later." />
  </Page></AppRoot>
) };
export const FullScreenError: S = { render: () => (
  <AppRoot variant="soft" syncBars={false}><Page>
    <ErrorState fill title="Something went wrong" description="Check your connection." action={<Button>Retry</Button>} />
  </Page></AppRoot>
) };
export const StackedButtonsAndFields: S = { render: () => (
  <AppRoot variant="soft" syncBars={false}><Page>
    <Section header="Profile">
      <Input label="Name" placeholder="Anna" />
      <ChipGroup showLabel label="Interests" multiple value={['a'] as string[]} onChange={() => {}} options={[{ value: 'a', label: 'Hiking' }, { value: 'b', label: 'Jazz' }]} />
      <Button>Save</Button>
      <Button variant="tinted">Cancel</Button>
    </Section>
  </Page></AppRoot>
) };
export const StatsUnderRangeSwitch: S = { render: () => (
  <AppRoot variant="soft" syncBars={false}><Page>
    <SegmentedControl label="Range" value={'7' as string} onChange={() => {}} options={[{ value: '7', label: '7 days' }, { value: '30', label: '30 days' }]} />
    <StatGrid><StatCard label="Likes" value="128" /><StatCard label="Matches" value="12" /></StatGrid>
  </Page></AppRoot>
) };
const items = [{ id: 'a', name: 'Anna' }, { id: 'b', name: 'Ben' }];
export const DeckButtonsContrast: S = { render: () => (
  <div style={{ display: 'grid', gap: 16 }}>
    {(['light', 'dark'] as const).map((scheme) => (
      <AppRoot key={scheme} variant="soft" scheme={scheme} syncBars={false} style={{ padding: 16, minHeight: 0 }}>
        <ProfileDeck items={items} getKey={(i) => i.id} getLabel={(i) => i.name} renderCard={(i) => <div style={{ height: 120 }}>{i.name}</div>} onSwipe={() => {}} />
      </AppRoot>
    ))}
  </div>
) };

export const PaddedSectionButtons: S = { render: () => (
  <AppRoot variant="soft" syncBars={false}><Page>
    <Section padded header="Actions">
      <Button stretched>Approve</Button>
      <Button stretched variant="danger">Reject</Button>
      <Button as="a" href="#x" variant="tinted">Link button</Button>
      <FilePicker stretched onFiles={() => {}}>Upload photo</FilePicker>
    </Section>
    <Section padded><DateWheels label="Birthday" showLabel value="2000-05-10" onChange={() => {}} /></Section>
  </Page></AppRoot>
) };
export const EmptyPhotoGrid: S = { render: () => (
  <AppRoot variant="soft" syncBars={false}><Page><PhotoGridEditor photos={[]} onAdd={() => {}} onRemove={() => {}} onReorder={() => {}} /></Page></AppRoot>
) };

export const PaddedStretchedDefault: S = { render: () => (
  <AppRoot syncBars={false}><Page>
    <Section padded header="Selfie review">
      <Button stretched>Approve</Button>
      <Button stretched variant="danger">Reject</Button>
      <FilePicker stretched onFiles={() => {}}>Upload photo</FilePicker>
    </Section>
  </Page></AppRoot>
) };
export const DeckActionsDark: S = { render: () => {
  const items = [{ id: 'a', name: 'Anna' }, { id: 'b', name: 'Boris' }];
  return (
    <div style={{ display: 'grid', gap: 16 }}>
      {(['default', 'soft'] as const).map((v) => (
        <AppRoot key={v} scheme="dark" variant={v === 'soft' ? 'soft' : undefined} syncBars={false}>
          <ProfileDeck items={items} getKey={(i) => i.id} getLabel={(i) => i.name} renderCard={(i) => <div style={{ height: 80 }}>{i.name}</div>} onSwipe={() => {}} />
        </AppRoot>
      ))}
    </div>
  );
} };
export const StatGridFitInCard: S = { render: () => (
  <AppRoot variant="soft" syncBars={false}><Page>
    <Section padded>
      <StatGrid fit flush><StatCard label="Recipients" value="1 240" /><StatCard label="Delivered" value="98%" tone="success" /><StatCard label="Failed" value="12" tone="danger" /><StatCard label="Blocked" value="7" /><StatCard label="Skipped" value="3" /></StatGrid>
    </Section>
  </Page></AppRoot>
) };
