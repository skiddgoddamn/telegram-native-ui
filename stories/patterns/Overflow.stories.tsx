import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar, Button, ButtonCell, Input, Textarea, Cell, Chip, ChipGroup, ChatRow, List, Page, ProfileDeck, ProfileCard, SearchBar, SegmentedControl, Section, TabBar, Tabs } from '../../src';

/** Full-page stories used by tests/overflow.spec.ts: nothing here may be wider than the viewport (360 / 390), and the fixed TabBar reserves its own room (Profile and Feed are long pages). */
const meta: Meta = { title: 'Patterns/Overflow', parameters: { layout: 'fullscreen' } };
export default meta;
type S = StoryObj;

const svg = (bg: string) => `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800"><rect width="600" height="800" fill="${bg}"/></svg>`)}`;
const people = [{ id: 'a', name: 'Anastasia-Konstantinopolskaya', bg: '#2f80ed' }, { id: 'b', name: 'Boris', bg: '#27ae60' }];
const card = (p: (typeof people)[number]) => <ProfileCard photos={[{ src: svg(p.bg), alt: p.name }]} name={p.name} age={27} subtitle="Saint Petersburg" highlights="3 shared interests: Jazz, Coffee, Hiking" chips={['Jazz', 'Coffee', 'Hiking', 'Photography', 'Travelling']} />;
const tabs = [{ value: 'home', label: 'Home', icon: 'home' }, { value: 'feed', label: 'Feed', icon: 'chat', badge: 3 }, { value: 'likes', label: 'Likes', icon: 'star' }, { value: 'me', label: 'Profile', icon: 'user' }];
const long = 'Supercalifragilisticexpialidocious_unbreakable_identifier_0123456789';

function Nav() { const [t, setT] = useState('home'); return <TabBar value={t} onChange={setT} options={tabs} />; }

export const Profile: S = { render: () => (
  <Page>
    <ProfileDeck items={people} getKey={(p) => p.id} renderCard={card} onSwipe={() => {}} />
    <List>
      <Section header="About"><Cell subtitle={long}>{long}</Cell><Cell after="value">Plain row</Cell></Section>
      <Section header="Interests"><ChipGroup multiple label="Interests" value={['a']} onChange={() => {}} options={['a', 'b', 'c', 'd', 'e', 'f', 'g'].map((v) => ({ value: v, label: `Interest number ${v}` }))} /></Section>
    </List>
    <div style={{ height: 400 }} data-testid="tail">End of profile</div>
    <Nav />
  </Page>
) };

export const Feed: S = { render: () => (
  <Page>
    <SearchBar value="" onChange={() => {}} />
    <Tabs label="Categories" value="a" onChange={() => {}} options={['a', 'b', 'c', 'd', 'e', 'f'].map((v) => ({ value: v, label: `Category ${v}` }))} />
    <SegmentedControl label="Sort" value="a" onChange={() => {}} options={[{ value: 'a', label: 'Newest' }, { value: 'b', label: 'Popular this week' }, { value: 'c', label: 'Following' }]} />
    <List>
      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => <ChatRow key={n} avatar={<Avatar name={`User ${n}`} />} title={n === 1 ? long : `User ${n}`} preview={long + long} time="12:30" unread={n} />)}
      <Section header="Section"><Cell chevron subtitle={long}>{long}</Cell><Chip>{long}</Chip></Section>
    </List>
    <div style={{ height: 300 }} data-testid="tail">End of feed</div>
    <Nav />
  </Page>
) };

/** Actions in a grouped list (Telegram style): ButtonCell between Cells is a full-width accent row with the Cell metrics; only the group's first and last rows take the outer radius. A primary Button lives outside the list. */
export const ActionsInList: S = { render: () => (
  <Page>
    <List>
      <Section header="Verification">
        <Cell subtitle="+7 900 000-00-00">Phone number</Cell>
        <ButtonCell before="check">Verify number</ButtonCell>
        <Cell subtitle="Not set">Email</Cell>
      </Section>
      <Section header="Account">
        <Cell>Notifications</Cell>
        <ButtonCell tone="danger">Log out</ButtonCell>
      </Section>
      <Section header="Bare Button in a Section (renders as an action row, dev warning)">
        <Cell>First</Cell>
        <Button>Change password</Button>
        <Cell>Last</Cell>
      </Section>
      <Button stretched size="l">Save changes</Button>
    </List>
  </Page>
) };

/** Short page: the fixed TabBar overlays the bottom, the page needs no scrolling. */
export const ShortPage: S = { render: () => (
  <Page><List><Section header="Feed"><Cell>Only item</Cell></Section></List><div data-testid="tail">End of page</div><Nav /></Page>
) };

/** Text fields in every shape (plain, compact, mono, textarea, search) for the 16px-on-touch check. */
export const TextFields: S = { render: () => (
  <Page>
    <List>
      <Section header="Fields" padded>
        <Input label="Name" placeholder="Name" />
        <Input label="Compact" placeholder="Compact" density="compact" />
        <Input label="Mono" placeholder="Mono" mono />
        <Textarea label="About" placeholder="About" />
        <SearchBar value="" onChange={() => {}} />
      </Section>
    </List>
  </Page>
) };
