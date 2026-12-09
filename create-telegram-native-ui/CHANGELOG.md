# create-telegram-native-ui

## 0.2.0

### Minor Changes

- 7fb9862: Desktop and cabinet components, Telegram-styled from theme variables with iOS and Android variants.
  
  - `AppShell` + `Sidebar`: responsive app layout with sections, icons, badges, an icon-only collapsed rail and a top bar slot. Below 840px the sidebar becomes an off-canvas drawer (or hides in favour of a `tabBar` slot with `mobileNav="tabbar"`).
  - `Drawer`: modal side panel (focus trap, Esc, backdrop, footer slot).
  - `Popover` and `Menu`: anchored dropdown with items, dividers, destructive and disabled entries, arrow/Home/End/type-ahead keys, Esc returning focus to the trigger.
  - `DateField`: labelled native date input (tinted chip on iOS).
  - `MultiSelect`: removable chips plus a checkmark listbox popover with keyboard support.
  - `InlineEdit`: click-to-edit text, Enter or blur saves, Escape cancels, optional `validate`.
  - `DataTable` for wide desktop tables: sticky header row, `maxHeight` for vertical scroll under it, `sticky` columns pinned while scrolling sideways.
  - New icons: `calendar`, `menu`, `more`, `edit`.
- e022f94: Add the `telegram-native-ui/data` entry: `StatCard`, `StatGrid`, `Delta`, `Sparkline`, `AreaChart`, `Funnel`, `DataTable`, `MasterDetail`. They are implemented in the kit's own Telegram-native design language with `--tg-theme-*` tokens, own SVG charts and a lightweight table (no Recharts, no TanStack), strict-CSP safe (budget 5 kB gz).
  
  BREAKING: the kit no longer targets tgui-dashboard or telegram-ui. The `--tgui--*` CSS variable alias layer is removed; use `--tg-*` / `--tnu-*`. Also fixes contrast of the muted `Badge` in light theme.
- 1d628c8: Native Telegram fidelity pass, driven by an audit against Telegram-iOS, Telegram-Android and Web A sources (values and file/line references in `docs/AUDIT-telegram-style.md`).
  
  - Separate fallback palettes per platform and scheme (iOS, Android, Web/Desktop; light and dark) using Telegram's real defaults.
  - BREAKING: `applyTheme` / `AppRoot` no longer nudge theme colors for WCAG contrast by default. Opt in with `<AppRoot ensureContrast>` or `applyTheme(app, el, { ensureContrast: true })`.
  - Android list style (full-width sections, blue headers, plain icons, no chevrons, 50dp rows), Material switch, platform checkbox/radio, tabs in place of the segmented control; iOS radii 11, hairline separators. New `CellIcon`.
  - Chat: Telegram bubble colors including light green outgoing, real tails, grouped corners (`joined`), meta/check colors, optional `wallpaper` on `ChatList`, unread dot on `VoiceMessage`.
  - Composer: no focus ring, Android layout with `onEmoji` and paper-plane send; voice recording with a lock pill and padlock animation and a larger live mic that follows the finger.
  - `usePopup().show` (native `showPopup`); `Modal` and `ActionSheet` restyled per platform and documented as fallbacks; toasts moved to the bottom; per-platform sheet titles, radii and heading weights.
