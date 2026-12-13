import { useRef, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Chip, Composer, IconButton, SessionList, type ComposerHandle, type SessionItem, type SessionProject } from '../src';

const meta: Meta = { title: 'Patterns/Sessions', parameters: { layout: 'fullscreen' } };
export default meta;
type S = StoryObj;

// Fixed clock so screenshots are stable: Wed 9 Dec 2026, 15:00.
const NOW = new Date(2026, 11, 9, 15, 0).getTime();
const at = (daysAgo: number, h: number, m: number) => new Date(2026, 11, 9 - daysAgo, h, m).getTime();

const projects: SessionProject[] = [
  { id: 'api', name: 'api', path: 'D:/work/shop/api' },
  { id: 'api2', name: 'api', path: 'D:/work/billing/api' },
  { id: 'web', name: 'web', path: 'D:/work/shop/web' },
  { id: 'kit', name: 'telegram-native-ui', path: 'D:/projects/telegram-native-ui' },
];
const sessions: SessionItem[] = [
  { id: '1', projectId: 'kit', title: 'Session list and unified composer button', state: 'running', at: at(0, 14, 58), timeLabel: 'now' },
  { id: '2', projectId: 'api', title: 'Fix refund webhook retries', preview: 'Waiting for your decision on the migration', state: 'attention', at: at(0, 14, 31) },
  { id: '3', projectId: 'web', title: 'Cart page layout on small screens', preview: 'Done. Updated 4 files, all tests pass.', state: 'done', unread: 2, at: at(0, 11, 5) },
  { id: '4', projectId: 'api2', title: 'Invoice PDF numbering', preview: 'Which prefix should the numbers use?', at: at(1, 18, 20) },
  { id: '5', projectId: 'api', title: 'A very long session title that has to be cut with an ellipsis on a single line', preview: 'Tests failed in 2 files', state: 'error', at: at(3, 9, 12) },
  { id: '6', projectId: 'web', title: 'Dark theme tokens', preview: 'Merged into main', at: at(5, 16, 40) },
  { id: '7', projectId: 'kit', title: 'Release 0.7.0 notes', preview: 'Changelog drafted', at: at(12, 10, 0) },
  { id: '8', projectId: 'api2', title: 'Rate limits', preview: 'Added a token bucket', at: new Date(2025, 10, 20, 12, 0).getTime() },
];

function Screen({ initialProject = null, loading, initialQuery = '', density }: { initialProject?: string | null; loading?: boolean; initialQuery?: string; density?: 'comfortable' | 'compact' }) {
  const [project, setProject] = useState<string | null>(initialProject);
  const [query, setQuery] = useState(initialQuery);
  const [sel, setSel] = useState<string | null>('2');
  const [more, setMore] = useState('');
  return (
    <div className="sb-chat" data-testid="sessions">
      <SessionList sessions={sessions} projects={projects} projectId={project} onProjectChange={setProject} query={query} onQueryChange={setQuery}
        selectedId={sel} onSelect={(s) => setSel(s.id)} onNewSession={() => {}} onMore={(x) => setMore(x.id)} loading={loading} now={NOW} locale="en-US" density={density} />
      {more && <div data-testid="more">more:{more}</div>}
    </div>
  );
}
export const SessionListScreen: S = { render: () => <Screen /> };
export const SessionListProject: S = { render: () => <Screen initialProject="api2" /> };
export const SessionListCompact: S = { render: () => <div style={{ width: 300 }}><Screen density="compact" /></div>, globals: { platform: 'tdesktop' } };
export const SessionListLoading: S = { render: () => <Screen loading /> };
export const SessionListEmptySearch: S = { render: () => <Screen initialQuery="zzz" /> };
export const ProjectSheetOpen: S = {
  render: () => <Screen />,
  play: async ({ canvasElement }) => { (canvasElement.querySelector('.tnu-slh__proj') as HTMLElement).click(); },
};

/** Unified mic/send button: empty field = mic, text = send, long press on send = dictate and append. */
function ComposerDemo({ text = '' }: { text?: string }) {
  const handle = useRef<ComposerHandle>(null);
  const [log, setLog] = useState<string[]>([]);
  const add = (s: string) => setLog((l) => [...l, s]);
  return (
    <div className="sb-chat">
      <div data-testid="log" style={{ flex: 1 }}>{log.join('|')}</div>
      <Composer defaultValue={text} onSend={(t) => add(`send:${t}`)} onAttach={() => {}} onEmoji={() => {}} onVoice={(r) => add(`voice:${r.durationMs > 0 ? 'ok' : 'zero'}`)}
        onDictate={() => { add('dictate'); setTimeout(() => handle.current?.appendTranscript('dictated words'), 0); }} onVoiceEvent={(e) => add(`${e.type}${e.dictation ? '*' : ''}`)} handle={handle} />
    </div>
  );
}
export const ComposerMic: S = { render: () => <ComposerDemo /> };
export const ComposerSend: S = { render: () => <ComposerDemo text="Ship it" /> };

/** Wide Telegram Desktop window: session list on the left, chat column with a centered, max-width composer; chips in `meta` line up with the field. */
function DesktopSplit({ text = '' }: { text?: string }) {
  const [sel, setSel] = useState<string | null>('1');
  return (
    <div style={{ display: 'flex', height: '100dvh' }} data-testid="desktop-split">
      <div style={{ width: 340, flex: 'none', display: 'flex', flexDirection: 'column', borderRight: '1px solid var(--tg-separator)' }}>
        <SessionList sessions={sessions} projects={projects} projectId={null} onProjectChange={() => {}} query="" onQueryChange={() => {}}
          selectedId={sel} onSelect={(s) => setSel(s.id)} onNewSession={() => {}} now={NOW} locale="en-US" />
      </div>
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', background: 'var(--tg-secondary-bg)' }}>
        <div style={{ flex: 1 }} />
        <Composer defaultValue={text} onSend={() => {}} onAttach={() => {}} onVoice={() => {}} placeholder="Message... (Enter to send, Shift+Enter for a new line)"
          tools={<IconButton icon="sparkle" label="Commands" />}
          meta={<div style={{ display: 'flex', gap: 6 }}><Chip>4 agents</Chip><Chip>Opus 5.5 Low</Chip><Chip>Bypass permissions</Chip></div>} />
      </div>
    </div>
  );
}
export const ComposerDesktopMic: S = { render: () => <DesktopSplit />, globals: { platform: 'tdesktop' } };
export const ComposerDesktopSend: S = { render: () => <DesktopSplit text="Ship it" />, globals: { platform: 'tdesktop' } };

/** Phone: the chips row sits right under the field, the bar background runs to the bottom (safe area counted once). */
export const ComposerMobileChips: S = {
  render: () => (
    <div className="sb-chat"><div style={{ flex: 1, background: 'var(--tg-secondary-bg)' }} />
      <Composer onSend={() => {}} onAttach={() => {}} onVoice={() => {}} tools={<IconButton icon="sparkle" label="Commands" />}
        meta={<div style={{ display: 'flex', gap: 6 }}><Chip>Opus 5.5 Low</Chip><Chip>Bypass permissions</Chip></div>} />
    </div>
  ),
};
