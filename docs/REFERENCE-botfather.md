# Reference: Telegram BotFather Mini App (webappinternal.telegram.org/botfather)

Reference only. Values are paraphrased from the app's own stylesheet (botfather.css v56, bootstrap-extra.css) and webapp-common.js, taken from a HAR of the authenticated app. Raw copies (CSS/JS only, user data scrubbed, sample markup anonymized) live in the gitignored `.audit/botfather/har/`. Screenshots: `.audit/botfather/botfather-390x844-ios*.png`, `botfather-420x800-desktop*.png` (offline render of the real HTML + real CSS, bot names/avatars replaced). Proprietary: never commit.

## Key finding: it does not use Telegram themeParams

BotFather is a fixed dark-only palette. It never reads `--tg-theme-*`. On load it calls `setHeaderColor('#212a33')`, `setBackgroundColor('#1a2026')`, `setBottomBarColor('#212a33')`, `MainButton.setParams({color:'#248BDA', text_color:'#fff'})`, `disableVerticalSwipes()`, and on iOS/Android `requestFullscreen()`. So "ideal look" = a fixed Telegram-dark-blue skin plus careful metrics, not theme mapping. Our kit's themeParams approach is more general; we should copy the metrics and structure, not the colors.

## Palette (fixed)

| Role | Value |
|---|---|
| Page bg | #1a2026 |
| Row / field / header surface | #212a33 (rows at .9 alpha) |
| Row hover, default-button hover | #293440 |
| Primary text / headers | #ffffff |
| Secondary text (descriptions, intro) | #8794a1 |
| Accent link / "add" row | #4cb2ff |
| Primary button, toggle on, MainButton | #248bda (hover #207cc2, disabled text #a6d8ff) |
| Toggle off | #e3695d (red, not gray) |
| Destructive row text | #f88277 |
| Chevron stroke | #5b6975 |
| Tab active pill | #2d3a47; tooltip/toast #374657; error toast #f88277 |
| Danger/warn/good | rgb(255,88,99) / (255,153,83) / (126,209,118), bg tints at 14% |

## Typography

- Font: ProductSans (self-hosted, 400 and 600/bold) with `-apple-system, system-ui, sans-serif` fallback; ligatures off; antialiased. Base body size is small: 12px/1.43.
- Intro title 22/30 bold white; intro text 13/17 secondary, max width 312px, centered.
- Section header 18/28 bold white, sentence case (not uppercase), padding 9px 12px.
- Section description 13/18 secondary, margin -8px 12px 12px.
- Row text 14/20 white; row title (`row-value`) 14/18 weight 600; row description 12/15 secondary.
- Inputs 14/20 (search 14/18); buttons 13/18 bold (15 on >=768px wide); toast 13; help text 12-13.
- Mono: ui-monospace, Roboto Mono, 500.
- Whole app is `user-select: none`.

## Layout and spacing

- Container `.tm-main`: width 480px, max-width 100%, centered; bottom padding 12.
- Page top padding = max(12px, content-safe-top + safe-top); bottom = safe-area-bottom; min-height = viewport height var.
- Section: padding 0 16px 12px. List edge inset 16px on a 390 screen gives 358px list.
- Grouped list (`tm-table-wrap`): radius 8, overflow hidden; rows are flat (radius 0) and stacked with a 1px gap showing the page bg as the separator (no border lines, no inset separators).
- Row: min-height 42, padding 9 24(right) 9 14, gap 8, flex centered. With a 34px avatar the row is 52 tall; without, 42.
- Avatar: 34x34, radius 4 for generic pic, fully round for users/bots.
- Chevron: 9x17 stroke icon absolutely positioned right 12, vertically centered, color #5b6975.
- Toggle row has right padding 9 and no chevron.
- Intro block: padding 21 12; avatar 64px round; header margin 0; text margin-top 4.
- Search field: radius 8, bg #212a33, height 42, input padding 12 42 12 48, left magnifier icon at ~19px, clear icon right, hidden when placeholder shown (opacity/visibility .2s).
- Empty state "island": radius 8, padding 32 14, 13/18 secondary, 40px mask icon, bold title margin-top 8.
- Radii tokens: default 8, min 3, popup 12.

## Controls

- Primary button: bg #248bda, white, radius 8, padding 12 15, bold 13/18, no shadow/outline; hover darker. Default button: bg #212a33, hover #293440. Link button: accent text, hover bg #212a33. Destructive is a row, not a button (red text on a normal row).
- Input (`form-control`): transparent inside a #212a33 radius-8 wrapper, padding 11 14, placeholder #8a98a6 fading to .4 opacity on focus (.15s). No focus ring/border at all. Error: text turns #e3695d.
- Toggle: 36x20 track, radius full, padding 2, 16px handle (#202932), on = #248bda, off = #e3695d; handle slides 16px in .3s cubic-bezier(.23,1,.32,1); track color .1s ease-in.
- Segmented/tabs: pills, gap 8, padding 5 10, radius 20, 13/17 weight 600; active bg #2d3a47 white.
- Checkboxes toggle-style, haptic `selectionChanged` on change.
- Toast: fixed bottom 30, centered, max 500, pill (radius 50), padding 11 16, 13px, soft shadow; enters translateY(120%)+fade over .3s cubic-bezier(.25,.46,.45,.94); success/warning use 24px leading icon; error toast is #f88277.

## Popups, sheets, dialogs

No custom confirm/alert UI. Confirmations use native `WebApp.showPopup` (buttons: destructive "Leave"/custom + cancel), errors/success use the toast, bottom action is the native MainButton (with `showProgress`). Dropdowns: Bootstrap menu, bg #2e3a47, hover #384553, auto-flips up/left when it would overflow. In-app sub-pages that stack (`.aj_popup`) are full-screen fixed layers with the same page bg and safe-area padding.

## Motion

- Page navigation: View Transitions API, root old/new, 200ms, cubic-bezier(.26,.08,.25,1), a fade plus scale 1.02 to 1 (no horizontal slide). Progress bar element gets its own transition group with no animation. Falls back to instant (`no-transition` class on body at load).
- Show/hide of list items: `.tr-enter` .1s, from opacity 0 and scale .9 (hidden state scale .98).
- Mode buttons .12s ease-in; search clear fade .2s; default transition token .2s ease.
- Back swipe (mobile only): a custom edge pill (52x140, radius 36, blur 12, bg header at .7 alpha, caret icon) appears on a swipe past 120px; haptic `soft`.
- Floating bot-anchor pill (mobile): blurred pill (blur 12, bg rgba(53,62,71,.7), border 1px page bg) centered at the top in the safe-area/native-title zone, scales 1.1 on hover; Android uses opaque rgba(14,17,20,.72), no blur.
- Haptics: `soft` on nav/dropdown/sort, `light` on actions, `selectionChanged` on toggles, `notification success` after saves.

## Press and hover

Hover is defined for clickable rows and buttons (row to #293440). There is NO `:active` pressed style and no tap-highlight reset in the stylesheet, so on touch the sticky hover is the only feedback, plus haptics. Interactive rows use `cursor: pointer`; static rows `cursor: default`.

## Scroll, header, safe areas

- Native header colored via `setHeaderColor`; no in-page header on mobile main screen (title is part of the scrolling intro). On wide screens header height token goes 32 to 56.
- Fullscreen on mobile: content padded by `--tg-content-safe-area-inset-top + --tg-safe-area-inset-top`; bottom padding = `--tg-safe-area-inset-bottom`; progress bar sits at the bottom on mobile; left/right `env(safe-area-inset-*)` only in wide-layout rules.
- Vertical swipe-to-close disabled; no explicit overscroll-behavior rules found; popups scroll themselves (`overflow-y:auto`).
- Platform classes `mobile platform-ios|android` drive only small tweaks (blur vs opaque pills).

## Diff vs telegram-native-ui

| Area | BotFather | Our kit (src/styles.css) | Suggested change |
|---|---|---|---|
| Color source | Fixed dark palette, ignores themeParams | `--tg-*` from themeParams + per-platform fallbacks | Keep ours; add an opt-in "botfather" skin token set (#1a2026/#212a33/#8794a1/#248bda) |
| Section header | 18/28 bold white sentence case | 13px 500 uppercase tinted `--tg-section-header` | Offer `variant="title"`: 18/28 bold, text color, no uppercase, padding 9 12 |
| Cell height | 42 / 52 with avatar, padding 9 14 | 44 iOS / 50 Android / 52 default, padding 8 16 | Fine; add compact density (42) and avatar row 34px |
| Cell text | 14 title (600 for value), 12 description | 16/17 title, 14 subtitle, 13 desc | Add `dense` size scale 14/12 for data-heavy lists |
| Separators | None, 1px gap showing bg | 1px line with inset 16 / 59 / 72 | Add `separator="gap"` option (flat rows + 1px gap) |
| Group radius | 8 | 10 default, 11 iOS, 0 Android | Allow `--tnu-r-section: 8px` in the skin |
| Chevron | 9x17 stroke, right 12, #5b6975, row has 24 right padding | `tnu-cell__chevron` -4px margin, `--tnu-chevron` | Verify size 9x17 and 12px right offset |
| Search field | 42px, #212a33, radius 8, inset icons, clear fades with placeholder-shown, no border | see inputs.tsx search | Match height 42, hide clear via `:placeholder-shown` CSS only |
| Inputs | No focus border, placeholder dims to .4 on focus | 1.5px accent border on focus-within, 48px min | Keep a11y focus; add optional `focus="none"` and placeholder fade |
| Primary button | Radius 8, 13px bold, padding 12 15 (42 tall); native MainButton for page action | 44/50 min-height, 16-17px | Provide `size="s"` 13px/42; keep MainButton as primary page action |
| Toggle | 36x20, off = red | 51x31 iOS switch, gray off | Keep native-like; optional compact toggle 36x20 for the skin |
| Pressed state | Hover only, no `:active` | `:active` pressed bg + opacity | Keep ours (better on touch); add `@media (hover:hover)` hover for desktop panels |
| Page transition | View Transitions fade + scale 1.02, 200ms, cubic-bezier(.26,.08,.25,1) | iOS slide / our `--tnu-ease` cubic-bezier(.2,.8,.2,1) | Add fade+scale variant using `document.startViewTransition` with fallback |
| Toast | Pill bottom 30, 13px, .3s cubic-bezier(.25,.46,.45,.94), translateY 120% | radius 12 (r-toast), per-platform | Add pill variant and bottom 30 default for the skin |
| Confirm/alert | Native `showPopup` + MainButton only | Custom dialogs/sheets plus native bridge | Prefer native popup when available (already in docs/AUDIT) |
| Safe areas | top = max(12, content-safe+safe), bottom safe | `--tnu-inset-*` sum of safe + content-safe | Add 12px minimum top padding in fullscreen |
| Back swipe | Custom edge pill, 120px threshold, haptic soft | not provided | Optional `BackSwipe` helper for fullscreen mode (low priority) |
| Font | ProductSans 400/600 | system stack | Keep system fonts (licensing); body base 14 for dense variant |
| Haptics | soft/light/selection/notification wired per control | check `useHaptics` coverage | Ensure toggles call selectionChanged, nav soft, save notification success |
| Text selection | `user-select:none` globally | not global | Apply to chrome elements only, not content |

## Take-aways (priority)

1. Add a "dense/botfather" skin: fixed dark tokens, 8px group radius, gap separators, 42/52 rows, 14/12 type, 18px bold section titles.
2. Search field and list row metrics (42 height, 34px avatar, 9x17 chevron) are the biggest visual wins.
3. Page transition: 200ms fade + scale 1.02 via View Transitions, no slide.
4. Keep our pressed `:active` states and themeParams support; BotFather's hover-only feedback is a weakness on touch.

## Status (0.10.0): adopted as the default look

Priority one. Implemented in `src/styles.css`: fixed BotFather fallback palette (dark) with a derived light palette and `color-mix` tokens driven by themeParams; rows 42/52, 14/12 text, 600 titles; gap separators (`--tnu-gap`); 18/28 section titles in `--tg-section-header`/text color; 8px radius; 9x17 chevron; 42px `SearchField`; 36x20 toggle with red off state; pill-tab `SegmentedControl`/`Tabs`; pill toast at bottom 30; `startPageTransition` (View Transitions, 200ms fade + scale 1.02); `:active` press kept on touch, hover only under `(hover: hover)`. Not copied: fonts (system stack), the back-swipe pill. The Retensy "cabinet" appearance stays an opt-in preset.
