import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button, IconButton, Tabs, Page, TabBar, PhotoCarousel, ProfileCard, ProfileDeck, PhotoGridEditor, CardGrid, ProfileCardSkeleton, ProfileDeckSkeleton, CardSkeleton, SkeletonList, Section, List, Cell, Avatar, type GridPhoto } from '../src';
import { mockTelegramEnv, useLocation } from '../src/hooks';
import { expect, waitFor, fireEvent } from 'storybook/test';

const meta: Meta = { title: 'Patterns/Profile', parameters: { layout: 'centered' } };
export default meta;
type S = StoryObj;

// Local SVG data URIs only: Storybook and the kit run under a strict CSP.
const svg = (bg: string, label: string) => `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800"><rect width="600" height="800" fill="${bg}"/><text x="300" y="410" font-size="64" text-anchor="middle" fill="#fff" font-family="sans-serif">${label}</text></svg>`)}`;
const photos = [
  { src: svg('#2f80ed', '1'), alt: 'First photo' },
  { src: svg('#27ae60', '2'), alt: 'Second photo' },
  { src: svg('#eb5757', '3'), alt: 'Third photo' },
];

export const Carousel: S = { render: () => <div style={{ width: 320 }}><PhotoCarousel photos={photos} /></div> };
export const CarouselSinglePhoto: S = { render: () => <div style={{ width: 320 }}><PhotoCarousel photos={photos.slice(0, 1)} aspect="1/1" /></div> };
export const CarouselEmpty: S = { render: () => <div style={{ width: 320 }}><PhotoCarousel photos={[]} aspect="4/5" placeholder={<span>No photos yet</span>} /></div> };

const people = [
  { id: 'anna', name: 'Anna', age: 24, city: 'Berlin, 3 km', bg: '#2f80ed', chips: ['Hiking', 'Jazz', 'Coffee'] },
  { id: 'ben', name: 'Ben', age: 28, city: 'Hamburg, 12 km', bg: '#27ae60', chips: ['Chess', 'Cycling'] },
  { id: 'carla', name: 'Carla', age: 26, city: 'Berlin, 5 km', bg: '#eb5757', chips: ['Films', 'Yoga'] },
  { id: 'dan', name: 'Dan', age: 31, city: 'Potsdam, 20 km', bg: '#3390ec', chips: ['Cooking', 'Travel'] },
  { id: 'eva', name: 'Eva', age: 23, city: 'Berlin, 1 km', bg: '#f2994a', chips: ['Music', 'Art'] },
];
type Person = (typeof people)[number];
const card = (p: Person) => <ProfileCard photos={[{ src: svg(p.bg, p.name), alt: p.name }, { src: svg('#4f4f4f', p.name), alt: `${p.name} 2` }]} name={p.name} age={p.age} subtitle={p.city} highlights="3 shared interests: Jazz, Coffee, Hiking" chips={p.chips} />;

export const Card: S = { render: () => <div style={{ width: 'min(340px, calc(100vw - 32px))' }}>{card(people[0]!)}</div> };
export const Deck: S = { render: () => <div style={{ width: 'min(340px, calc(100vw - 32px))' }}><ProfileDeck items={people} getKey={(p) => p.id} renderCard={card} onSwipe={() => {}} empty={<span>No more profiles nearby</span>} /></div> };
export const DeckEmpty: S = { render: () => <div style={{ width: 'min(340px, calc(100vw - 32px))' }}><ProfileDeck<Person> items={[]} getKey={(p) => p.id} renderCard={card} onSwipe={() => {}} empty={<span>No more profiles nearby</span>} /></div> };
export const DeckLogged: S = { render: () => { const [log, setLog] = useState(''); return <div style={{ width: 'min(340px, calc(100vw - 32px))' }}><ProfileDeck items={people} getKey={(p) => p.id} renderCard={card} onSwipe={(p, d) => setLog(`${p.id}:${d}`)} /><div data-testid="log">{log}</div></div>; } };

const gridAll: GridPhoto[] = [1, 2, 3, 4, 5, 6].map((n) => ({ id: `g${n}`, src: svg(['#2f80ed', '#27ae60', '#eb5757', '#3390ec', '#f2994a', '#4f4f4f'][n - 1]!, String(n)) }));
const GridDemo = ({ initial }: { initial: GridPhoto[] }) => {
  const [list, setList] = useState(initial);
  return (
    <div style={{ width: 'min(340px, calc(100vw - 32px))' }}>
      <PhotoGridEditor photos={list} onAdd={(files) => setList((l) => [...l, ...files.map((f, i) => ({ id: `n${Date.now()}${i}`, src: svg('#828282', f.name.slice(0, 6)) }))])}
        onRemove={(id) => setList((l) => l.filter((p) => p.id !== id))} onReorder={(ids) => setList((l) => ids.map((id) => l.find((p) => p.id === id)!))} />
    </div>
  );
};
export const GridEmpty: S = { render: () => <GridDemo initial={[]} /> };
export const GridThree: S = { render: () => <GridDemo initial={gridAll.slice(0, 3)} /> };
export const GridFull: S = { render: () => <GridDemo initial={gridAll} /> };
export const GridUploadingAndError: S = { render: () => <GridDemo initial={[gridAll[0]!, { ...gridAll[1]!, uploading: true }, { ...gridAll[2]!, error: true }]} /> };

function LocationDemo() {
  const loc = useLocation();
  const [out, setOut] = useState('');
  return <div style={{ width: 'min(320px, calc(100vw - 32px))' }}><Button onClick={async () => setOut(JSON.stringify(await loc.request()))}>Request location</Button><div data-testid="location">{out}</div></div>;
}
export const LocationRequest: S = { render: () => { mockTelegramEnv({ version: '8.0', location: { granted: true, data: { latitude: 55.75, longitude: 37.62 } } }); return <LocationDemo />; } };
export const Grid: S = { render: () => <div style={{ width: 'min(360px, calc(100vw - 32px))' }}><CardGrid>{people.map((p) => <div key={p.id}>{card(p)}</div>)}</CardGrid></div> };
export const DeckSwipeOnly: S = { render: () => <div style={{ width: 'min(340px, calc(100vw - 32px))' }}><ProfileDeck swipeOnly items={people} getKey={(p) => p.id} renderCard={card} onSwipe={() => {}} empty={<span>No more profiles nearby</span>} /></div> };

/** Card stack that fills the page between the header and the TabBar: no page scroll, round skip/like buttons plus an app action in the middle. `likeDirection` mirrors the whole deck (gesture, fly-out, arrow keys, stamps, button order). */
const FeedFill = ({ likeDirection }: { likeDirection: 'left' | 'right' }) => {
  const [tab, setTab] = useState('feed');
  return (
    <Page>
      <h1 style={{ margin: '0 0 8px', fontSize: 20 }}>Feed</h1>
      <ProfileDeck fill likeDirection={likeDirection} items={people} getKey={(p) => p.id} renderCard={card} onSwipe={() => {}} empty={<span>No more profiles nearby</span>}
        extraAction={<Button variant="tinted" size="s">Message</Button>} />
      <TabBar value={tab} onChange={setTab} options={[{ value: 'feed', label: 'Feed', icon: 'home' }, { value: 'likes', label: 'Likes', icon: 'heart' }, { value: 'me', label: 'Profile', icon: 'user' }]} />
    </Page>
  );
};
export const FeedFillStory: S = { name: 'Feed fill', parameters: { layout: 'fullscreen' }, argTypes: { likeDirection: { control: 'inline-radio', options: ['right', 'left'] } }, args: { likeDirection: 'right' }, render: (a) => <FeedFill likeDirection={(a as { likeDirection: 'left' | 'right' }).likeDirection} /> };
export const FeedFillLikeLeft: S = { name: 'Feed fill, like on the left', parameters: { layout: 'fullscreen' }, render: () => <FeedFill likeDirection="left" /> };

/** Physics deck: the card follows the finger and turns about its bottom edge, the next card rises with the drag, a fast flick throws it (spring back below the threshold), stamps fade in, glossy sheen follows the drag. Tap the middle of the photo for onCardTap. The play test throws the first card with the Like button and checks a tap. */
export const DeckPhysics: S = {
  render: () => {
    const [log, setLog] = useState<string[]>([]);
    return <div style={{ width: 'min(340px, calc(100vw - 32px))' }}>
      <ProfileDeck sheen likeDirection="left" items={people} getKey={(p) => p.id} renderCard={card} onSwipe={(p, d) => setLog((l) => [...l, `${p.id}:${d}`])} onCardTap={(p) => setLog((l) => [...l, `tap:${p.id}`])} extraAction={<Button variant="tinted">Write</Button>} empty={<span>No more profiles nearby</span>} />
      <div data-testid="log">{log.join(' ')}</div>
    </div>;
  },
};
/** Same deck with an interaction test: Like throws the first card, a tap on the info area reports onCardTap. */
export const DeckPhysicsInteraction: S = {
  render: DeckPhysics.render,
  play: async ({ canvasElement }) => {
    const top = () => canvasElement.querySelector('.tnu-deck__card--top') as HTMLElement;
    const first = top().getAttribute('aria-label');
    const like = canvasElement.querySelector('.tnu-deck__btn--like') as HTMLElement;
    like.click();
    await waitFor(() => expect(canvasElement.querySelector('[data-testid="log"]')!.textContent).toContain(':right'), { timeout: 2000 });
    await waitFor(() => expect(top().getAttribute('aria-label')).not.toBe(first));
    const photo = top().querySelector('.tnu-profile__info') as HTMLElement;
    fireEvent.pointerDown(photo, { pointerId: 7, clientX: 50, clientY: 50 }); fireEvent.pointerUp(photo, { pointerId: 7, clientX: 50, clientY: 50 });
    await expect(canvasElement.querySelector('[data-testid="log"]')!.textContent).toContain('tap:');
  },
};
/** Glossy photo finish: the highlight sits only on the photo, seeded per card (three cards, three placements). */
export const CardSheen: S = { render: () => <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>{people.slice(0, 3).map((p) => <div key={p.id} style={{ width: 'min(240px, calc(100vw - 32px))' }}><ProfileCard sheen photos={[{ src: svg(p.bg, p.name), alt: p.name }]} name={p.name} age={p.age} subtitle={p.city} /></div>)}</div> };

const details = (p: Person) => <>
  <p style={{ margin: 0 }}>Coffee nerd, weekend hikes, looking for someone to explore the city with. Long enough text to scroll the card on a phone.</p>
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, rowGap: 8 }}>{p.chips.map((c) => <span key={c} className="tnu-chip">{c}</span>)}</div>
  {[1, 2].map((i) => <img key={i} alt="" src={svg(i === 1 ? '#3a5f8f' : '#7a4f6f', `${p.name} ${i + 1}`)} style={{ width: '100%', borderRadius: 12 }} />)}
</>;
/** Full feed layout: fill deck in a Page with TabBar, each card scrolls vertically (photo, then the whole profile); like/skip/write pinned above the TabBar. */
export const DeckScrollableFixed: S = {
  parameters: { layout: 'fullscreen' },
  render: () => <Page>
    <ProfileDeck fill sheen likeDirection="left" actionsPlacement="fixed" items={people} getKey={(p) => p.id} renderCard={card} renderDetails={details} onSwipe={() => {}} extraAction={<Button variant="tinted">Write</Button>} empty={<span>No more profiles nearby</span>} />
    <TabBar value="feed" onChange={() => {}} options={[{ value: 'feed', label: 'Feed', icon: 'home' }, { value: 'likes', label: 'Likes', icon: 'heart' }, { value: 'me', label: 'Profile', icon: 'user' }]} />
  </Page>,
};

/** TabBar with an avatar "Me" tab (label hidden, still the accessible name); the active avatar gets an accent ring. */
export const TabBarAvatar: S = {
  parameters: { layout: 'fullscreen' },
  render: () => { const [tab, setTab] = useState('me'); return <Page><TabBar value={tab} onChange={setTab} options={[{ value: 'feed', label: 'Feed', icon: 'home' }, { value: 'likes', label: 'Likes', icon: 'heart', badge: 3 }, { value: 'me', label: 'Profile', hideLabel: true, bare: true, avatar: { src: svg('#3a5f8f', 'A'), name: 'Anna Lee', size: 32 } }, { value: 'x', label: 'Broken', hideLabel: true, avatar: { src: '/missing.png', name: 'Bo Kim' } }]} /></Page>; },
};

/** Deck on a scrolling page: photo card on top (swipe), the full profile below as Sections, like/skip pinned above the TabBar. */
export const DeckWithSectionsBelow: S = {
  parameters: { layout: 'fullscreen' },
  render: () => { const p = people[0]!; return <Page>
    <ProfileDeck sheen likeDirection="left" actionsPlacement="fixed" items={people} getKey={(x) => x.id} renderCard={card} onSwipe={() => {}} />
    <div style={{ marginTop: 16 }}>{details(p)}</div>
    <TabBar value="feed" onChange={() => {}} options={[{ value: 'feed', label: 'Feed', icon: 'home' }, { value: 'likes', label: 'Likes', icon: 'heart' }, { value: 'me', label: 'Profile', icon: 'user' }]} />
  </Page>; },
};

/** Square photos for grids (`aspect="1/1"`); an absolutely positioned overlay in the photo stays on its corner. */
export const CardSquare: S = { render: () => <div style={{ width: 180 }}><ProfileCard aspect="1/1" photos={[{ src: svg(people[0]!.bg, people[0]!.name), alt: people[0]!.name }]} name={people[0]!.name} age={people[0]!.age} badge={<span style={{ background: '#000a', color: '#fff', borderRadius: 999, padding: '2px 8px' }}>new</span>} /></div> };

/** Skeletons that match the loaded layout box for box (toggle to compare): ProfileCard grid, deck, Cell rows, Card grid. */
export const Skeletons: S = {
  parameters: { layout: 'fullscreen' },
  render: () => {
    const [loaded, setLoaded] = useState(false);
    return <Page><List>
      <Button onClick={() => setLoaded((v) => !v)}>{loaded ? 'Show skeletons' : 'Show content'}</Button>
      <CardGrid minItemWidth={150}>{people.slice(0, 2).map((p) => loaded ? <ProfileCard key={p.id} aspect="1/1" photos={[{ src: svg(p.bg, p.name), alt: p.name }]} name={p.name} age={p.age} subtitle={p.city} chips={p.chips.slice(0, 2)} /> : <ProfileCardSkeleton key={p.id} aspect="1/1" like />)}</CardGrid>
      <Section header="Likes">{loaded ? people.slice(0, 3).map((p) => <Cell key={p.id} before={<Avatar name={p.name} size={56} />} subtitle={p.city}>{p.name}</Cell>) : <SkeletonList rows={3} avatar={56} subtitle />}</Section>
      <CardGrid minItemWidth={160}>{[0, 1].map((i) => <CardSkeleton key={i} media={112} />)}</CardGrid>
    </List></Page>;
  },
};
export const DeckSkeleton: S = { parameters: { layout: 'fullscreen' }, render: () => <Page><ProfileDeckSkeleton actionsPlacement="fixed" chips={2} /><TabBar value="feed" onChange={() => {}} options={[{ value: 'feed', label: 'Feed', icon: 'home' }, { value: 'me', label: 'Profile', icon: 'user' }]} /></Page> };

const demoCss = `.sb-cards .c2 { transform-origin: 12px 20px; } .tnu-tabbar__icon--play .sb-cards .c2 { animation: sb-shuffle .5s ease-out; } @keyframes sb-shuffle { 40% { transform: translate(3px,-2px) rotate(10deg); } }
.tnu-tabbar__icon--play .sb-bulb .ray { animation: sb-ray .5s ease-out both; } @keyframes sb-ray { from { opacity: 0; } }`;
/** Animated tab icons: the newly active tab's icon pops and its SVG parts animate (cards shuffle, bulb rays light up). */
export const TabBarAnimatedIcons: S = {
  parameters: { layout: 'fullscreen' },
  render: () => { const [tab, setTab] = useState('feed'); return <Page><style>{demoCss}</style><TabBar value={tab} onChange={setTab} options={[
    { value: 'feed', label: 'Feed', animatedIcon: <svg className="sb-cards" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><rect x="5" y="5" width="12" height="15" rx="2.5" /><rect className="c2" x="8" y="3" width="12" height="15" rx="2.5" fill="var(--tg-bottom-bar-bg, #fff)" /></svg> },
    { value: 'tests', label: 'Tests', animatedIcon: <svg className="sb-bulb" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3Z" /><path className="ray" d="M3 9h1M20 9h1M5 3.5l.8.8M19 3.5l-.8.8" /></svg> },
    { value: 'me', label: 'Profile', icon: 'user' },
  ]} /></Page>; },
};

/* Compact grid tiles (People screen) and the glass filter button next to glass Tabs. */
export const GridCompactLongNames: S = { render: () => <div style={{ width: 'min(360px, calc(100vw - 32px))' }}><CardGrid minItemWidth={150}>{['Александра-Виктория', 'Maria Fernanda Lopez', 'Ян', 'Оля'].map((n, i) => <ProfileCard key={n} variant="compact" photos={[{ src: svg(people[i % people.length]!.bg, n), alt: n }]} name={n} age={24 + i} subtitle="Нижний Новгород" badge={i < 2 ? <span style={{ background: "#3390ec", color: "#fff", borderRadius: 999, padding: "1px 6px", fontSize: 11 }}>✓</span> : undefined} />)}</CardGrid></div> };
export const GridCompact: S = { render: () => <div style={{ width: 'min(360px, calc(100vw - 32px))' }}><CardGrid minItemWidth={150}>{people.map((p, i) => <ProfileCard key={p.id} variant="compact" photos={[{ src: svg(p.bg, p.name), alt: p.name }]} name={i === 1 ? 'Александра-Константинова' : p.name} age={p.age} subtitle={`${p.city}, очень длинная строка с расстоянием и интересами`} badge={i % 2 ? <span style={{ background: '#3390ec', color: '#fff', borderRadius: 999, padding: '1px 6px', fontSize: 11 }}>new</span> : undefined} overlay={<IconButton variant="glass" compact icon="heart" label="Like" size={16} />} />)}</CardGrid></div> };
export const GlassFilterButton: S = { render: () => { const [v, setV] = useState<'all' | 'near' | 'new'>('all'); return <div style={{ display: 'flex', gap: 8, alignItems: 'center', padding: 16, background: 'linear-gradient(135deg,#eb5757,#3390ec)' }}><Tabs variant="glass" label="People" value={v} onChange={setV} options={[{ value: 'all', label: 'Все' }, { value: 'near', label: 'Рядом' }, { value: 'new', label: 'Новые' }]} /><IconButton variant="glass" icon="filter" label="Фильтры" badge={2} /></div>; } };
/* Emoji stamps: a random pick per card from several per direction, growing with the drag; the commit pops (appear, bounce, fade). */
const LIKE_E = ['❤️‍🔥', '💘', '😍', '💖']; const SKIP_E = ['👎', '😈', '✋', '😮‍💨', '🥱'];
export const DeckStampPop: S = { render: () => <div style={{ width: 'min(340px, calc(100vw - 32px))' }}><ProfileDeck items={people} getKey={(p) => p.id} renderCard={card} onSwipe={() => {}} stampPop stampVariants={{ like: LIKE_E.length, skip: SKIP_E.length }} renderStamp={(k, { variant }) => <span style={{ fontSize: 96, lineHeight: 1 }}>{(k === 'like' ? LIKE_E : SKIP_E)[variant]}</span>} empty={<span>No more profiles nearby</span>} /></div> };
/* Default transition: drag in 2D, throw diagonally along the release direction with spin; drag stickers stay static, the pop plays. */
export const DeckDiagonalThrow: S = { render: () => <div style={{ width: 'min(340px, calc(100vw - 32px))' }}><ProfileDeck items={people} getKey={(p) => p.id} renderCard={card} onSwipe={() => {}} sheen stampPop stampVariants={{ like: LIKE_E.length, skip: SKIP_E.length }} renderStamp={(k, { variant }) => <span style={{ fontSize: 96, lineHeight: 1 }}>{(k === 'like' ? LIKE_E : SKIP_E)[variant]}</span>} empty={<span>No more profiles nearby</span>} /></div> };
/* transition="pageCurl": the top card curls like a book page from the dragged edge; buttons curl it too. */
export const DeckPageCurl: S = { render: () => <div style={{ width: 'min(340px, calc(100vw - 32px))' }}><ProfileDeck transition="pageCurl" items={people} getKey={(p) => p.id} renderCard={card} onSwipe={() => {}} stampPop stampVariants={{ like: LIKE_E.length, skip: SKIP_E.length }} renderStamp={(k, { variant }) => <span style={{ fontSize: 96, lineHeight: 1 }}>{(k === 'like' ? LIKE_E : SKIP_E)[variant]}</span>} empty={<span>No more profiles nearby</span>} /></div> };

/** Opt-in static `highlight` ring (premium or cosmetic): plain, gradient, glow for epic/legendary. */
export const CardHighlight: S = { render: () => <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>{[{ stops: ['#2f81f7'] }, { stops: ['#a371f7', '#f778ba'], glow: true }, { stops: ['#f0a020', '#ffd866', '#f0a020'], width: 4, glow: true }].map((h, i) => <div key={i} style={{ width: 'min(220px, calc(100vw - 32px))' }}><ProfileCard highlight={h} photos={[{ src: svg(people[i]!.bg, people[i]!.name), alt: people[i]!.name }]} name={people[i]!.name} age={people[i]!.age} subtitle={people[i]!.city} /></div>)}</div> };
