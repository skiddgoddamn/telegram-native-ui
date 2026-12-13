import type { Meta, StoryObj } from '@storybook/react-vite';
import { Alert, AppRoot, Avatar, Button, IconButton, MultiSelect, Page, PageHeader, Select } from '../../src';
import { TAGS } from '../fixtures';

/** How the kit behaves inside a host app: theme overrides, host button styles, embedded root, page chrome. */
const meta: Meta = {
  title: 'Patterns/Host integration',
  parameters: { layout: 'fullscreen', docs: { description: { component: 'Brand theme overrides, host-owned button styling next to kit components, an embedded AppRoot and page-header/alert chrome.' } } },
};
export default meta;
type S = StoryObj;

/** Brand overrides via AppRoot `theme` (button color, radius token) and the Avatar image fallback. */
export const ThemeOverrides: S = {
  render: (_, ctx) => (
    <Page>
      <AppRoot platform={ctx.globals.platform} scheme={ctx.globals.scheme} syncBars={false} theme={{ button_color: '#e11d48', accent_text_color: '#e11d48', '--tnu-radius': '2px' }}>
        <div className="sb-pad sb-stack">
          <Avatar name="Ann Lee" src="https://invalid.example/missing.png" size={56} />
          <Button>Brand button, 2px radius</Button>
          <Button variant="tinted">Tinted</Button>
          <MultiSelect label="Tags" options={TAGS} value={['vip']} onChange={() => {}} />
        </div>
      </AppRoot>
    </Page>
  ),
};

/** A host app's own button styling next to kit components: the kit reset has zero specificity, so the host look must survive (padding, background, border). */
export const HostStyles: S = {
  render: () => (
    <Page>
      <div className="sb-pad sb-stack">
        <button type="button" className="sb-hostbtn">Host button (own padding, background, border)</button>
        <Button>Kit button</Button>
        <Button variant="tinted">Kit tinted</Button>
        <button type="button" className="sb-hostbtn">Another host button</button>
      </div>
    </Page>
  ),
};

/** `AppRoot embedded`: inherits the host page font, size and background instead of forcing its own. */
export const EmbeddedRoot: S = {
  parameters: { ownRoot: true },
  render: () => (
    <div style={{ fontFamily: 'Georgia, serif', fontSize: 17, background: '#fff7e6', padding: 16, color: '#222' }}>
      <p>Host page paragraph in the host font.</p>
      <AppRoot embedded scheme="light" appearance="cabinet" syncBars={false}>
        <p>Embedded root text keeps the host font and background.</p>
        <Select label="Plan" options={[{ value: 'free', label: 'Free' }, { value: 'pro', label: 'Pro' }]} defaultValue="pro" onValueChange={() => {}} />
        <Button variant="filled">Save</Button>
      </AppRoot>
    </div>
  ),
};

/** Page header with back link and actions above stacked alert tones. */
export const PageChrome: S = {
  render: () => (
    <Page>
      <PageHeader title="Clients" subtitle="14 total" back={{ label: 'Home', onClick() {} }} actions={<IconButton icon="plus" label="Add client" />} />
      <div className="sb-pad sb-stack">
        <Alert tone="info" title="Heads up">Imports run every night at 03:00.</Alert>
        <Alert tone="success" action={<Button variant="plain" size="m">View</Button>}>Campaign sent to 318 clients.</Alert>
        <Alert tone="warning" title="Limit almost reached" onDismiss={() => {}}>You have used 92% of your monthly messages.</Alert>
        <Alert tone="error" title="Payment failed" action={<Button variant="plain" size="m">Update card</Button>}>Your card was declined.</Alert>
      </div>
    </Page>
  ),
};
