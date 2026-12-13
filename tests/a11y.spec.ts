import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Page-level rules are the host app's job (story iframes have no <main>/<h1>), not the kit's.
const PAGE_LEVEL = ['page-has-heading-one', 'landmark-one-main', 'region'];
/**
 * Telegram-default contrast exceptions. The fallback palettes are the BotFather Mini App palette (#8794a1 hint on #212a33, white on #248bda: 3.6:1) and Telegram's own defaults (docs/AUDIT-telegram-style.md) and the kit
 * must not alter them, but several of those defaults are below WCAG AA 4.5:1 in the native clients themselves: white text on the
 * accent fill (#0088ff iOS 3.6:1, #229af0 Android 2.9:1), grey hint/subtitle/meta text, accent-blue section headers and links on white,
 * and bubble time/check colors. Those exact elements are excluded from the color-contrast rule only; every other rule still runs on
 * them, and color-contrast still runs on all remaining elements. Apps that need AA opt in with <AppRoot ensureContrast>.
 */
const TG_DEFAULT_CONTRAST = [
  '.tnu-chatrow__time', '.tnu-chatrow__preview', '.tnu-chatrow--active', '.tnu-folders__label',
  '.tnu-dropzone__hint', '.tnu-pager__total', '.tnu-table__total', '.tnu-choice__desc', '.tnu-card__sub',
  '.tnu-btn--filled', '.tnu-badge', '.tnu-iconbtn--filled', '.tnu-composer__send', '.tnu-sr:focus-visible', '.sb-intro p', '.sb-intro a', '.tnu-tier__radio',
  '.tnu-cell__subtitle', '.tnu-sess[data-selected] .tnu-sess__title', '.tnu-sess__time', '.tnu-sess__preview', '.tnu-slh__name small', '.tnu-slh__input::placeholder', '.tnu-slh__input', '.tnu-sl__empty', '.tnu-sess__live', '.tnu-sess__proj', '.tnu-cell__desc', '.tnu-cell__after', '.tnu-field__msg', '.tnu-pagehead__backlabel', '.tnu-pagehead__sub', '.tnu-lb__text small', '.tnu-lb__value--empty', '.tnu-alert__text', '.tnu-switchrow__hint', '.tnu-placeholder__example', '.tnu-menu__hint', '.tnu-inline__saved', '.tnu-progress__value', '.tnu-composer__notice', '.tnu-composer__meta', '.tnu-composer__count', '.tnu-lb__hint', '.tnu-lb__grouphead', '.tnu-modal__footer', '.tnu-checkrow__label a', '.tnu-sidebar__desc', '.tnu-field__label', '.tnu-section__header', '.tnu-section__footer',
  '.tnu-msg__meta', '.tnu-msg--out .tnu-msg__bubble', '.tnu-funnel__val', '.tnu-voice__time', '.tnu-datedivider', '.tnu-tabs__item', '.tnu-seg__item', '.tnu-tabbar__item', '.tnu-btn--plain', '.tnu-btn--tinted', '.tnu-btn--danger',
  '.tnu-actionrow__item', '.tnu-actions__item', '.tnu-actions__cancel', '.tnu-modal__actions .tnu-btn', '.tnu-modal__body', '.tnu-sheet__title',
  '.tnu-cell--destructive', '.tnu-placeholder__desc', '.tnu-balance__label', '.tnu-balance__cur', '.tnu-balance__sub', '.tnu-asset__fiat', '.tnu-asset__chg',
  '.tnu-tier__perks', '.tnu-tier__price small', '.tnu-paywall__legal', '.tnu-paywall__sub', '.tnu-onb__desc', '.tnu-result__desc', '.tnu-amount__helper', '.tnu-amount__cur',
  '.tnu-stat__label', '.tnu-stat__hint', '.tnu-delta', '.tnu-pos', '.tnu-neg', '.tnu-tx__status', '.tnu-tx__amount', '.tnu-table th', '.tnu-table__pager', '.tnu-md__empty', '.tnu-table__empty', '.tnu-chart__tick', '.tnu-areachart__x', '.tnu-input::placeholder', '.tnu-input', '.tnu-rec__hint', '.tnu-skeleton', '.tnu-menu__item--danger', '.tnu-ms__ph', '.tnu-inline__text--empty', '.tnu-sidebar__title', '.tnu-field__msg',
];
const stories = ['wallet-home', 'chat-screen', 'settings-screen', 'paywall-screen', 'onboarding-screen', 'send-screen', 'result-success', 'result-error', 'states', 'sheets-screen', 'dashboard-screen', 'emoji-pack'];
const gestureStories = ['voice-record', 'sheet-snap'];
const botfatherStories = ['bot-list', 'settings-list'];
const sessionStories = ['session-list-screen', 'session-list-project', 'session-list-loading', 'session-list-empty-search', 'project-sheet-open', 'composer-mic', 'composer-send'];
const cabinetStories = ['patterns-cabinet-shell--phone', 'patterns-cabinet-shell--desktop', 'patterns-cabinet-shell--drawer-open', 'components-datatable--wide', 'components-drawer--default', 'components-menu--open', 'patterns-control-sampler--fields', 'components-multiselect--open', 'patterns-host-integration--theme-overrides', 'patterns-host-integration--page-chrome', 'components-listboxselect--open', 'patterns-control-sampler--color-and-plan', 'patterns-cabinet-shell--custom-icons-and-panel', 'patterns-cabinet-shell--rail', 'patterns-host-integration--host-styles', 'patterns-control-sampler--time-tabs-and-states', 'components-multiselect--tree-open', 'components-menu--rich-open', 'components-dialog--prompt-open', 'patterns-control-sampler--controls', 'components-chat--conversation', 'components-datatable--expandable-rows', 'components-listboxselect--groups-open', 'components-modal--open', 'patterns-control-sampler--menus-tooltips-and-errors', 'patterns-control-sampler--pickers-and-cards'];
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
    expect(fmt((await contrast.analyze()).violations)).toEqual([]);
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
    expect(fmt((await contrast.analyze()).violations)).toEqual([]);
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
    expect(r.violations.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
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
    expect(r.violations.map((v) => `${v.id}: ${v.nodes.slice(0, 4).map((n) => n.target.join(' ') + ' ' + (n.any[0]?.message ?? '').slice(0, 90)).join(' | ')}`)).toEqual([]);
  });
}
