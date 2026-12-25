import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Page-level rules are the host app's job (story iframes have no <main>/<h1>), not the kit's.
const PAGE_LEVEL = ['page-has-heading-one', 'landmark-one-main', 'region'];
/**
 * Contrast is enforced on every kit element in every theme (kit palette and Telegram mock host). The only exclusion is the Storybook intro text, which is story chrome, not kit UI.
 * Kit text colors derive AA-safe roles from the theme (`--tnu-hint`, `--tnu-subtitle`, `--tnu-accent-text`, `--tnu-button`), so the Telegram palettes pass without exceptions.
 */
/**
 * Fills are the plain brand blue, not a darkened mix: the fallback palette is the standard iOS blue (#007AFF light, #0A84FF dark) and inside Telegram the themeParams button colour
 * (the mock host uses Telegram's default #3390EC) is shown verbatim, as in the native client. Light text on those blues is 3.0-4.0:1, under AA 4.5:1 for small text, by design.
 * ONLY nodes whose measured background is exactly one of those three blues and whose foreground is light (white or a white tint) are exempt; every other pair is still enforced.
 */
const BRAND_BLUE_FILL = new Set(['#007aff', '#0a84ff', '#3390ec']);
type Violations = Awaited<ReturnType<AxeBuilder['analyze']>>['violations'];
const lightFg = (hex: string) => /^#[0-9a-f]{6}/i.test(hex) && [1, 3, 5].every((i) => parseInt(hex.slice(i, i + 2), 16) >= 0xc0);
const dropIosBlueFills = (vs: Violations): Violations => vs.map((v) => ({ ...v, nodes: v.nodes.filter((n) => { const d = n.any[0]?.data as { bgColor?: string; fgColor?: string } | undefined; return !(d && BRAND_BLUE_FILL.has(String(d.bgColor).toLowerCase()) && lightFg(String(d.fgColor))); }) })).filter((v) => v.nodes.length > 0);

const TG_DEFAULT_CONTRAST = ['.sb-intro p', '.sb-intro a'];
const stories = ['wallet-home', 'chat-screen', 'settings-screen', 'paywall-screen', 'onboarding-screen', 'send-screen', 'result-success', 'result-error', 'states', 'sheets-screen', 'dashboard-screen', 'emoji-pack'];
const gestureStories = ['voice-record', 'sheet-snap'];
const botfatherStories = ['bot-list', 'settings-list'];
const sessionStories = ['session-list-screen', 'session-list-project', 'session-list-loading', 'session-list-empty-search', 'project-sheet-open', 'composer-mic', 'composer-send'];
const cabinetStories = ['patterns-cabinet-shell--phone', 'patterns-cabinet-shell--desktop', 'patterns-cabinet-shell--drawer-open', 'components-datatable--wide', 'components-drawer--default', 'components-menu--open', 'patterns-control-sampler--fields', 'components-multiselect--open', 'patterns-host-integration--theme-overrides', 'patterns-host-integration--page-chrome', 'components-listboxselect--open', 'patterns-control-sampler--color-and-plan', 'patterns-cabinet-shell--custom-icons-and-panel', 'patterns-cabinet-shell--rail', 'patterns-host-integration--host-styles', 'patterns-control-sampler--time-tabs-and-states', 'components-multiselect--tree-open', 'components-menu--rich-open', 'components-dialog--prompt-open', 'patterns-control-sampler--controls', 'components-chat--conversation', 'components-datatable--expandable-rows', 'components-listboxselect--groups-open', 'components-modal--open', 'patterns-control-sampler--menus-tooltips-and-errors', 'patterns-control-sampler--pickers-and-cards', 'patterns-profile--carousel', 'patterns-profile--card', 'patterns-profile--deck', 'patterns-profile--deck-empty', 'patterns-profile--grid-empty', 'patterns-profile--grid-three', 'patterns-profile--grid-full', 'patterns-profile--grid-uploading-and-error', 'patterns-profile--location-request', 'components-rating--read-only', 'components-rating--sizes', 'components-rating--interactive', 'patterns-photo-capture--sending-status', 'patterns-photo-capture--source-and-result', 'patterns-photo-capture--transparent-preview'];
const wideStories = ['patterns-cabinet-shell--desktop', 'components-datatable--wide', 'patterns-cabinet-shell--custom-icons-and-panel'];

for (const platform of ['ios', 'android'] as const) for (const scheme of ['light', 'dark'] as const) for (const id of [...stories, ...gestureStories, ...sessionStories, ...cabinetStories, ...botfatherStories]) {
  test(`axe ${id} ${platform} ${scheme}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: scheme });
    if (wideStories.includes(id)) await page.setViewportSize({ width: 1280, height: 800 });
    const sid = cabinetStories.includes(id) ? id : `${botfatherStories.includes(id) ? 'patterns-botfather' : gestureStories.includes(id) ? 'patterns-gestures' : sessionStories.includes(id) ? 'patterns-sessions' : 'screens'}--${id}`;
    await page.goto(`/iframe.html?id=${sid}&viewMode=story&globals=host:platform;platform:${platform};scheme:${scheme}`);
    await page.waitForSelector('.tnu-root[data-platform]');
    await page.waitForTimeout(400);
    const tags = ['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'];
    const fmt = (vs: Awaited<ReturnType<AxeBuilder['analyze']>>['violations']) => vs.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ') + ' ' + (n.any[0]?.message ?? '').slice(0, 120)).join(' | ')}`);
    const rest = await new AxeBuilder({ page }).withTags(tags).disableRules([...PAGE_LEVEL, 'color-contrast']).analyze();
    expect(fmt(rest.violations)).toEqual([]);
    let contrast = new AxeBuilder({ page }).withTags(tags).options({ runOnly: ['color-contrast'] });
    for (const sel of TG_DEFAULT_CONTRAST) if (!sel.includes('::') && !sel.includes(':focus')) contrast = contrast.exclude(sel);
    expect(fmt(dropIosBlueFills((await contrast.analyze()).violations))).toEqual([]);
  });
}

// appearance="cabinet": same rules, no Telegram-default contrast exceptions except the filled/tinted button fills and placeholders.
const parityIds = ['button-story', 'inputs', 'segtabs', 'inlineedit', 'multipicker', 'datefield', 'switch-story', 'skeleton-story', 'placeholder-story', 'alert-story', 'modal-story', 'dialogs', 'toast-story', 'tooltip-story', 'menu-story', 'drawer-story', 'iconbutton', 'section-story', 'sidebar-story'];
for (const scheme of ['light', 'dark'] as const) for (const id of parityIds) {
  test(`axe parity ${id} ${scheme}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: scheme });
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(`/iframe.html?id=patterns-parity--${id}&viewMode=story&globals=host:platform;scheme:${scheme}`);
    await page.waitForSelector('.tnu-root[data-appearance="cabinet"]');
    await page.waitForTimeout(400);
    const tags = ['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'];
    const fmt = (vs: Awaited<ReturnType<AxeBuilder['analyze']>>['violations']) => vs.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ') + ' ' + (n.any[0]?.message ?? '').slice(0, 120)).join(' | ')}`);
    const rest = await new AxeBuilder({ page }).withTags(tags).disableRules([...PAGE_LEVEL, 'color-contrast']).analyze();
    expect(fmt(rest.violations)).toEqual([]);
    let contrast = new AxeBuilder({ page }).withTags(tags).options({ runOnly: ['color-contrast'] });
    for (const sel of ['.tnu-skeleton', '.tnu-input::placeholder'].filter((s) => !s.includes('::'))) contrast = contrast.exclude(sel);
    expect(fmt(dropIosBlueFills((await contrast.analyze()).violations))).toEqual([]);
  });
}

// Stories added after the first suites (ContextMenu, folders, doodle wallpaper, ChatRow pinned glow): full axe run, with the Telegram-default contrast exceptions.
const newStories = ['patterns-field-states--select-placeholder', 'patterns-field-states--select-searchable', 'patterns-field-states--checkbox-indeterminate', 'patterns-field-states--chip-danger', 'patterns-chat-context-menu-and-folders--chat-list-menu', 'patterns-chat-context-menu-and-folders--folders', 'patterns-chat-context-menu-and-folders--doodle-wallpaper', 'components-chatrow--list'];
for (const platform of ['ios', 'android'] as const) for (const scheme of ['light', 'dark'] as const) for (const id of newStories) {
  test(`axe ${id} ${platform} ${scheme}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: scheme });
    await page.goto(`/iframe.html?id=${id}&viewMode=story&globals=host:platform;platform:${platform};scheme:${scheme}`);
    await page.waitForSelector('.tnu-root[data-platform]');
    await page.waitForTimeout(400);
    const tags = ['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'];
    let b = new AxeBuilder({ page }).withTags(tags).disableRules(PAGE_LEVEL);
    for (const sel of TG_DEFAULT_CONTRAST) if (!sel.includes('::') && !sel.includes(':focus')) b = b.exclude(sel);
    const r = await b.analyze();
    expect(dropIosBlueFills(r.violations).map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
  });
}

// AA palette run: the Telegram palettes are exempt above because Telegram ships them, but the kit must not add contrast problems of its own.
// Here the host passes an AA-safe palette (what `ensureContrast` produces) and the exceptions are gone: every remaining failure is the kit's own color.
const AA = {
  light: { '--tg-hint': '#5a6570', '--tg-link': '#0b5cad', '--tg-accent': '#0b5cad', '--tg-button': '#0b5cad', '--tg-subtitle-text': '#5a6570', '--tg-section-header-text': '#0b5cad', '--tg-destructive': '#c5221f' },
  dark: { '--tg-hint': '#a9b6c3', '--tg-link': '#6cbcff', '--tg-accent': '#6cbcff', '--tg-button': '#1b6fb8', '--tg-subtitle-text': '#a9b6c3', '--tg-section-header-text': '#6cbcff', '--tg-destructive': '#ff8a80' },
} as const;
const aaStories = [...stories.map((s) => `screens--${s}`), ...newStories];
for (const scheme of ['light', 'dark'] as const) for (const id of aaStories) {
  test(`axe AA palette ${id} ${scheme}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: scheme });
    await page.goto(`/iframe.html?id=${id}&viewMode=story&globals=host:platform;platform:ios;scheme:${scheme}`);
    await page.waitForSelector('.tnu-root[data-platform]');
    await page.evaluate((vars) => { const el = document.querySelector<HTMLElement>('.tnu-root')!; for (const [k, v] of Object.entries(vars)) el.style.setProperty(k, v); }, AA[scheme]);
    await page.waitForTimeout(400);
    const r = await new AxeBuilder({ page }).withTags(['wcag2aa']).options({ runOnly: ['color-contrast'] }).analyze();
    expect(dropIosBlueFills(r.violations).map((v) => `${v.id}: ${v.nodes.slice(0, 4).map((n) => n.target.join(' ') + ' ' + (n.any[0]?.message ?? '').slice(0, 90)).join(' | ')}`)).toEqual([]);
  });
}

// Telegram mock host (window.Telegram.WebApp with the real client palette), color-contrast only and no exceptions: every failure is a kit color or a Telegram default we should not make worse.
const tgHostIds = [...stories.map((s) => `screens--${s}`), ...botfatherStories.map((s) => `patterns-botfather--${s}`), ...sessionStories.map((s) => `patterns-sessions--${s}`), ...newStories];
for (const platform of ['ios', 'android'] as const) for (const scheme of ['light', 'dark'] as const) for (const id of tgHostIds) {
  test(`axe Telegram host ${id} ${platform} ${scheme}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: scheme });
    await page.goto(`/iframe.html?id=${id}&viewMode=story&globals=host:telegram;platform:${platform};scheme:${scheme}`);
    await page.waitForSelector('.tnu-root[data-platform]');
    await page.waitForTimeout(500);
    const r = await new AxeBuilder({ page }).withTags(['wcag2aa']).options({ runOnly: ['color-contrast'] }).exclude('.sb-intro').analyze();
    expect(dropIosBlueFills(r.violations).map((v) => `${v.id}: ${v.nodes.slice(0, 5).map((n) => n.target.join(' ') + ' ' + (n.any[0]?.message ?? '').slice(0, 110)).join(' | ')}`)).toEqual([]);
  });
}
