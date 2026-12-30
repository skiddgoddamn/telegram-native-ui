# create-telegram-native-ui

## 0.81.1

No changes in this release.

## 0.81.0

No changes in this release.

## 0.80.3

No changes in this release.

## 0.80.2

### Patch Changes

- 4a174ed: `Tabs scrollable` and `FolderTabs` no longer scroll the page on mount or on change: the active tab is brought into view by moving only the strip itself (no `scrollIntoView`), so a strip below the fold stays where it is. Works the same in right-to-left.

## 0.80.1

### Patch Changes

- d08503e: Light theme: fields, search, compact controls and field icon buttons now use a translucent fill (`--tnu-field-bg`, `--tnu-ctl-fill-hover`), so they no longer melt into a grey page. Dark theme is unchanged; surfaces that must stay opaque (`--tnu-surface-2`, drawer) are unchanged.

## 0.80.0

### Minor Changes

- 61faaf6: - `AddTile`: the "+ Add ..." tile for lists and grids (tile, row and hero forms, drag-and-drop files).
  - `SortControl`: sort pill with field and direction menu. `Menu` items take `checked` (`menuitemradio`).
  - `useHScroll` and mouse scrolling for scrollable `Tabs`, `FolderTabs` and `SegmentedControl`: wheel and drag, a drag never clicks.
  - `Tabs variant="glass"` looks like glass on desktop: thinner surface, specular rim, raised lens under the active tab. Opaque without `backdrop-filter`, with reduced transparency and `glass={false}`. In a scrollable bar the surface moved to `.tnu-tabswrap--glass`.
  - Rows, accordions and cards hover with an accent tint: the old grey equalled the page colour. New tokens `--tnu-row-hover`, `--tnu-row-press`.

## 0.79.0

No changes in this release.

## 0.78.0

No changes in this release.

## 0.77.0

No changes in this release.

## 0.76.0

No changes in this release.

## 0.75.0

No changes in this release.

## 0.74.1

No changes in this release.

## 0.74.0

No changes in this release.

## 0.73.2

### Patch Changes

- 22e8ccc: `Select` keeps `fieldClassName` and `fieldStyle` when it draws the kit list (searchable, `picker="listbox"` or a mouse device).

## 0.73.1

No changes in this release.

## 0.73.0

No changes in this release.

## 0.72.0

No changes in this release.

## 0.71.0

No changes in this release.

## 0.70.0

No changes in this release.

## 0.69.0

No changes in this release.

## 0.68.1

No changes in this release.

## 0.68.0

No changes in this release.

## 0.67.1

### Patch Changes

- bf71e23: Toasts of an embedded root (`AppRoot embedded`) render in the body-level portal host shared with modals, sheets and popovers, so a clipped, transformed or short host container no longer cuts or misplaces them. A full-page root keeps its own stack. `ToastProvider` accepts `portalFrom` (a ref to an embedded root) for hosts that mount the provider themselves.

## 0.67.0

### Minor Changes

- ba6f87e: Layout system: one inset, one rhythm, blocks that space themselves, so an app no longer writes spacing CSS around kit components.
  
  - New tokens `--tnu-inset` (16px; `--tnu-cell-px` follows it), `--tnu-stack-gap`, `--tnu-section-gap`, `--tnu-modal-px`, `--tnu-focus-ring`.
  - `Section`: one gap between sections with or without a `List` (never a double one) and across neighbouring islands; a `Section` straight in a `Page` gets the page gutter; new `variant` (`card` | `fill` | `plain`), `fill` is automatic inside `Modal`, `BottomSheet`, `Drawer`, `Card` and `Popover`. The body is now the surface and rows are transparent on it: no page-coloured 1px line next to every hairline, no grey frame around a child with a margin.
  - `Cell`: controls in `after` / `action` are centred, share one right edge (icon buttons of both sizes are aligned optically) and never make the row taller; long titles, values and trailing buttons wrap inside the row; a large custom title is no longer clipped vertically.
  - `Badge`: `variant="soft" | "solid"` for status pills, extra attributes pass through, a long label truncates.
  - `Modal` / `BottomSheet`: body blocks are spaced evenly, the dialog is never taller than the screen (the body scrolls), fields have one outline with a focus ring on the same frame, footer buttons keep their variant. On phones a `sheetOnPhone` dialog with a filled primary stacks its buttons full width.
  - `SegmentedControl` keeps its track in a `Section` (same control on every surface).
  - `PageHeader`: new `description` (wraps under the title); with `align="start"` the trailing action ends on the card edge.
  - Embedded islands: overlays render in a body-level host that mirrors the island's theme (a clipped, transformed or unmounted host container no longer breaks a dialog); the portal target is re-resolved on every open; kit headings resist host `.page h2` / `.card p` rules.
  - Buttons, chips, section headers and footers never leave their container.
  
  Migration (visual changes, no API removed):
  
  - `Modal` `actions`: a `<Button>` without `variant` is now a filled button, as everywhere else. For the old text-button look pass `variant="plain"` (the `dialog.*` helpers already do).
  - A `Section` inside a `Modal`, sheet, drawer, `Card` or `Popover` is now a tinted group. Pass `variant="card"` for the old look.
  - `SegmentedControl` in a `Section` has a track and an 8px margin. A `Section` directly in a `Page` is inset by 16px; sections stacked without a `List` are 12px apart. Remove your own margins, gaps and backgrounds around these.
  - In the default (Telegram) appearance rows are separated by the hairline only, so a list is 1px shorter per row.
  - CSS that relied on `.tnu-section__body > *` being painted with `--tg-section-bg`, or on the body being page-coloured, should set its own background.

## 0.66.1

No changes in this release.

## 0.66.0

No changes in this release.

## 0.65.0

No changes in this release.

## 0.64.0

No changes in this release.

## 0.63.1

No changes in this release.

## 0.63.0

No changes in this release.

## 0.62.0

No changes in this release.

## 0.61.0

No changes in this release.

## 0.60.0

No changes in this release.

## 0.59.0

No changes in this release.

## 0.58.0

No changes in this release.

## 0.57.0

No changes in this release.

## 0.56.0

No changes in this release.

## 0.55.3

No changes in this release.

## 0.55.2

No changes in this release.

## 0.55.1

No changes in this release.

## 0.55.0

No changes in this release.

## 0.54.1

### Patch Changes

- 47fb416: Fix `Button stretched` / `FilePicker stretched` overflowing the right edge inside `Section padded` (width is now the inset width), and raise the ProfileDeck skip/like icon contrast (>= 3:1 in light and dark, default and soft).

## 0.54.0

No changes in this release.

## 0.53.0

No changes in this release.

## 0.52.2

### Patch Changes

- 2fefe85: Sticker: the static fallback is now sized to the sticker box (it collapsed to zero height under line-height 0, so the emoji vanished when the lottie download was blocked or slow) and a stalled download times out after 10 s into the fallback. A ProgressBar placed directly in a Page gets the same side inset as section headers.

## 0.52.1

No changes in this release.

## 0.52.0

No changes in this release.

## 0.51.1

No changes in this release.

## 0.51.0

### Minor Changes

- 6b839d9: New SidebarUser account row for the Sidebar footer (avatar, name, hint; text hides in the rail). Cabinet sidebar footer is now transparent instead of a white box.

## 0.50.0

No changes in this release.

## 0.49.0

### Minor Changes

- ed21fc2: SegmentedControl overflow: mouse wheel scrolls it sideways (only when it overflows and not at the edge), the selected item smoothly reveals its neighbours (also with arrow keys), and soft edge fades show when more content exists on a side.

## 0.48.0

No changes in this release.

## 0.47.1

### Patch Changes

- df30940: Sidebar footer is now a compact row: the footer content (user card) and the collapse toggle sit on one line, the toggle is a 36px button instead of a 44px circle on its own row. In the collapsed rail the toggle stays centered.

## 0.47.0

### Minor Changes

- 234f893: Opt-in `<AppRoot variant="soft">` theme variant (large radii, pill gradient buttons derived from the theme button/accent colors, soft card shadows; light and dark), new `VerifiedBadge` component (blue check, inline SVG, `size`, `label`), and `useLocation().denied` (access requested and refused). The default look is unchanged.

## 0.46.0

### Minor Changes

- 1f3772d: TabBar is now a floating rounded pill in the Telegram Wallet style: translucent blurred bar inset from the screen edges, icon above label, and a lighter capsule that slides under the active tab (accent icon and label). Works with light and dark theme variables.

## 0.45.0

No changes in this release.

## 0.44.0

### Minor Changes

- 7ffea29: Add `useVisualViewport` (pins a chat layout to the iOS visual viewport via `--tnu-vvh`/`--tnu-vvt`), fix `.tnu-seg--scroll` stretching the page on phones, and keep composer and search inputs at 16px on touch screens so iOS does not zoom.

## 0.43.0

No changes in this release.

## 0.42.0

### Minor Changes

- 862f9fd: Chip and ToggleChip get `size="m"` (as tall as a compact field, `--tnu-h-s`) for toolbars next to a search or a compact Select. Compact fields (`density="compact"`, including Select and ListboxSelect) now use the same `--tnu-ctl-fill` as SearchField and no frame, so a toolbar row has one fill in light and dark.

## 0.41.0

No changes in this release.

## 0.40.1

### Patch Changes

- 7bb1c6e: Select (list mode) and DateField now honour `density="compact"`: Select forwards it to ListboxSelect, DateField applies it to its field frame instead of leaking it onto the input.

## 0.40.0

### Minor Changes

- 537f197: `Cell` accepts `target` and `rel` for link rows; `target="_blank"` adds `rel="noopener noreferrer"` automatically.

## 0.39.0

No changes in this release.

## 0.38.0

No changes in this release.

## 0.37.0

No changes in this release.

## 0.36.0

No changes in this release.

## 0.35.0

No changes in this release.

## 0.34.1

No changes in this release.

## 0.34.0

No changes in this release.

## 0.33.0

### Minor Changes

- 94bc5df: Base text size is now a token, `--tnu-font-size`, per platform: 17px on iOS (Telegram body text), 16px on Android and web, 14px on Telegram Desktop (unchanged there). Previously every root used 14px. Only inherited text changes (kit components set their own sizes); to keep the old look set `theme={{ '--tnu-font-size': '14px' }}` on `AppRoot`. `haptic()` no longer calls `navigator.vibrate` before the first user gesture, which removes the browser's "Blocked navigator.vibrate" console error.

## 0.32.0

No changes in this release.

## 0.31.3

No changes in this release.

## 0.31.2

No changes in this release.

## 0.31.1

No changes in this release.

## 0.31.0

No changes in this release.

## 0.30.0

No changes in this release.

## 0.29.1

No changes in this release.

## 0.29.0

No changes in this release.

## 0.28.3

No changes in this release.

## 0.28.2

No changes in this release.

## 0.28.1

No changes in this release.

## 0.28.0

No changes in this release.

## 0.27.1

No changes in this release.

## 0.27.0

No changes in this release.

## 0.26.2

No changes in this release.

## 0.26.1

No changes in this release.

## 0.26.0

No changes in this release.

## 0.25.0

No changes in this release.

## 0.24.0

No changes in this release.

## 0.23.0

No changes in this release.

## 0.22.0

No changes in this release.

## 0.21.1

No changes in this release.

## 0.21.0

No changes in this release.

## 0.20.3

No changes in this release.

## 0.20.2

No changes in this release.

## 0.20.1

No changes in this release.

## 0.20.0

No changes in this release.

## 0.19.0

No changes in this release.

## 0.18.1

No changes in this release.

## 0.18.0

### Minor Changes

- 7cbcbc5: Textarea gets an opt-in `counter` prop (shows `length / maxLength` under the field). Pager now fits a 390px phone with a total label and siblings (tighter buttons under 430px).

## 0.17.0

No changes in this release.

## 0.16.0

No changes in this release.

## 0.15.0

No changes in this release.

## 0.14.0

No changes in this release.

## 0.13.0

No changes in this release.

## 0.12.0

No changes in this release.

## 0.11.0

No changes in this release.

## 0.10.0

### Minor Changes

- 6053a23: The default look now follows Telegram's official BotFather Mini App: 42/52px rows with 14/12px text, flat rows separated by a 1px gap, 8px group radius, 18px sentence-case section titles, 36x20 toggle, pill tabs and toast, 9x17 chevron. Colors still come from the user's Telegram themeParams (dark fallback = BotFather palette, new analogous light palette; derived tokens follow live themes). New: `SearchField`, `startPageTransition` (View Transitions), `Avatar size={34}`. The "cabinet" appearance is unchanged. Visual change for every screen: refresh screenshot baselines.

## 0.9.0

No changes in this release.

## 0.8.1

### Patch Changes

- 99e35a4: Cabinet appearance final pass: flat full-height `Sidebar variant="rail"` with a `searchHint` kbd in the search slot; grey modal/drawer cards with the original widths; drawer focuses the first content field on open (not the close X); toasts get an optional `dismissible` close button (on by default in cabinet), a status dot, oldest-first order, and a provider-less toast host now picks up the cabinet appearance even when the first toast fires before `AppRoot` mounts; `MultiSelect layout="chips-above"` shows the total option count in "Add (n)" and hides its label and chevron in cabinet; menu, tooltip, segmented control, inline edit and skeleton polish.

## 0.8.0

No changes in this release.

## 0.7.1

### Patch Changes

- 248a92a: Cabinet leftovers: `Sidebar variant="rail"` (icon + label rail of `groups` with a second panel, `search`/`footer`/`railFooter` slots, collapse to the rail with a flyout), no spinner on loading buttons in `appearance="cabinet"`, `dialog` options `icon` and `closeButton` (destructive confirms get a danger badge and an X in cabinet), `Modal` `icon`, menu `kbd` field, `DateField` `locale` (formatted text over the native picker), `MultiSelect layout="chips-above"` with `addLabel`.

## 0.7.0

### Minor Changes

- a2d64f9: `AppRoot appearance="cabinet"`, an opt-in desktop/cabinet look for the browser (grey canvas, white surfaces, 12/16px radii, flat buttons with a hover wash and 0.97 press, bordered 44px fields with a 3px focus ring, 52x32 switch, bordered segmented control, 16px popovers with a scale-in, navy pill toasts, floating-island sidebar, Telegram-dark `#0e1621`/`#17212b` palette, AA-safe accent colours). It applies only outside Telegram and forces the `web` platform there; inside a Mini App the native style stays, so one app ships both. Dialog and toast hosts follow it. Storybook toolbar gets an `appearance` switch plus 19 `Parity` stories.
  
  Also: `Modal dismissOutside={false}`, controlled `Menu open`/`onOpenChange`, identical consecutive toasts are replaced instead of stacked, `ListboxSelect disabled`/`name`, `InlineEdit clickToEdit={false}` (no bubbling of click/keys to a parent link while editing), `SkeletonList`/`SkeletonTable`/`SkeletonCards`.
- bad4ec8: 0.7.0: FilePicker/UploadButton (button and dropzone), Chip/ToggleChip/ChipGroup, ChoiceCard, clickable Card, Cell `action`, search Input with clear and `error={true}`, SegmentedControl per-option disabled/tooltip, scrollable Tabs, IconButton success tone, Button `download` and ref for `as="a"`, Switch count/after, Textarea `highlights`, DataTable `renderRow`/`totalLabel`/children/rest props, Pager `totalLabel`, StatCard node delta, Checkbox/Accordion passthrough.

## 0.6.0

### Minor Changes

- 87def80: 0.6.0.
  
  Modal: a close (X) button, on by default and platform-styled (`closeButton`, `closeLabel`; hidden when `dismissible` is false). The built-in `dialog.*` host keeps its native-looking buttons without it.
  
  Composer: `inputRef`, `onKeyDown` (call `preventDefault()` to take over Enter), `inputLabel` and `title`, and a `pinned` (sticky at the bottom) and `glass` (translucent, blurred) mode.
  
  Menu: `label` can be any node (add `text` for type-ahead and the accessible name), plus a `badge` chip ("new", "soon") and an `after` slot. Tabs and SegmentedControl: `badge` accepts text or a node, Tabs takes `className`, and an option's `linkProps` is passed to the link component (`replace`, `scroll`, ...). Badge: tone `warn` is an alias of `warning`.
  
  Pager: `base` (0 or 1) for zero-based APIs. `dialog.alert/confirm/prompt/choice` accept a ReactNode message (the native Telegram popup is used for plain text only).
  
  InlineEdit: async `onSave` (a rejection shows its message and keeps editing, the field is disabled while saving), `multiline` (Ctrl/Cmd+Enter saves), `renderValue` and `saveErrorMessage`.
  
  Tooltip: `delay`, `placement="auto"` and automatic flipping when there is no room, sideways clamping inside the viewport, keyboard focus, Esc to dismiss and touch long-press.
  
  New: `JumpButton` (scroll to the end or top of long lists), `QrCode` and `encodeQr` (dependency-free QR generator, UTF-8, versions 1-40, error correction L/M/Q/H, theme-aware or classic black on white), `FieldError`. Form fields: `errorId`, and Textarea and Select now link their error with `aria-describedby` and `aria-invalid` like Input.

## 0.5.0

### Minor Changes

- ed81293: 0.5.0.
  
  Fix: outside Telegram (SDK script loaded but no initData) the theme no longer forces `data-scheme="light"`; it follows `prefers-color-scheme`. `AppRoot scheme` accepts `light`, `dark` or `auto`, and an explicit value always wins (for apps with their own theme toggle).
  
  Buttons and fields: Button `size="s"`, `success` and `glass` variants, typed `target`/`rel` with `as="a"`. IconButton accepts any node icon and a `danger` tone. Checkbox and Switch take a ReactNode label (Checkbox shows it). Input/Textarea/Select: `fieldClassName`, `fieldStyle`, `density="compact"`, `mono`. Badge `warning`. SegmentedControl scrolls sideways beyond 5 options. Section can be header-only. Cell `selected` makes a single-choice row (checkmark on iOS, Material radio on Android).
  
  Selects: ListboxSelect and ColorField get `labelHidden` and `compact`; ListboxSelect gets groups, dividers and an option `hint`.
  
  Overlays: `toast()` works without AppRoot or a provider (own themed host), toasts get `info` and `warning` tones, `duration` (0 = sticky) and `action`; `useToast` falls back to it. Modal gets `size` (s/m/l/full), `dismissible`, `beforeClose` guard and a `footer` slot.
  
  Chrome: PageHeader `sticky`, `blur`, `align="start"` (iOS), `linkComponent` for back, actions no longer stretch. AppShell no longer renders an empty top bar on desktop. Sidebar footer is sticky and items can have a `description`.
  
  Chat: Composer controlled `value`/`onChange`, `tools`, `meta`, `notice`, `sendDisabled`, `readOnly`, `counter`. ChatList `unread` count on the jump button and `scrollerRef`. ChatBubble `avatar`/`avatarSpace`; the empty line before the time is gone.
  
  Data: DataTable expandable rows (`renderExpanded`), `rowClassName`, `rowTone`, server sort (`sort`/`onSortChange`), server paging (`total`/`page`/`onPage`) and `mobileCards`. StatCard `spark` slot and value `tone`.
  
  New: Stepper, Slider, ProgressBar, Accordion, Pager. New icons: heart, mail, link, external, qr.

## 0.4.0

### Minor Changes

- 40d156a: Third batch: DateField time/datetime-local, InlineEdit (maxLength, allowEmpty, savedMessage, controlled editing), MultiSelect search and nested options, Menu href/node icons/shortcut hints and useContextMenu, Tooltip placement, Skeleton width/height/radius, Placeholder art/example/node icon, inline Switch with hint, Tabs/SegmentedControl dot/badge/href, and the promise dialog API (dialog.alert/confirm/prompt/choice, useDialog).

## 0.3.0

### Minor Changes

- af91ebb: Gaps found while integrating the kit into a real app.
  
  - Build: `dist` ESM now has explicit `.js` specifiers (`./icons.js`, `../hooks/index.js`), so every entry imports in plain Node ESM and in vitest without `server.deps.inline`. `npm run verify` and CI import every entry in Node.
  - `generateNonce` uses `globalThis.crypto.getRandomValues` and lives in an edge-safe module, also importable as `telegram-native-ui/server/csp` (no `node:crypto`).
  - `buildCsp`: new `scriptSrc`, `styleSrc`, `frameSrc` options next to `connectSrc` / `imgSrc`, and `styleAttr: true` for an optional `style-src-attr 'unsafe-inline'`. All values are still checked against header injection.
  - Late-loaded `telegram-web-app.js`: `onWebAppReady(cb)` and every hook (`useTelegram`, `useInitData`, `useColorScheme`, `useThemeParams`, `useSafeArea`, ...) and `AppRoot` now pick up the WebApp when it appears after mount, so no ready gate is needed.
  - `Avatar` falls back to initials when the image fails to load.
  - Radius token: `--tnu-radius` (alias `--tnui-radius`) overrides section, card and button radius.
  - Haptics fall back to `navigator.vibrate` outside Telegram (`configureHaptics({ vibrate: false })` turns it off; `canVibrate()` reports support).
  - `AppRoot` `theme` prop: brand overrides (themeParams keys or raw CSS variables) re-applied after every `themeChanged`; they also apply with no Telegram at all.
  - `syncTelegramTheme()` and `<TelegramThemeBridge />`: supported way to mirror theme, safe-area and viewport variables plus `data-platform` / `data-scheme` onto `<html>` (or any element) outside an `AppRoot` subtree.
  - The `/data` entry has been published since 0.2.0.
  - Tests assert the iOS and Android metric tokens and platform-specific rules from the Telegram style audit, and that `AppRoot` / `mockTelegramEnv` switch them.
  
  Cabinet additions in the same release:
  
  - Icons: `Sidebar`, `TabBar`, `SegmentedControl`/`Tabs` options and `CellIcon` accept a ReactNode as well as a built-in name (`renderIcon`, `IconLike`).
  - `Sidebar` items: dot-only badge (`dot`), `panel` slot for a contextual list under the nav, and a `linkComponent` (also on `AppShell`) so `next/link` can render `href` items. `Cell` and `Button` take `as={Component}`.
  - `Toast` actions: `show({ text, action: { label, onClick } })`.
  - `ListboxSelect`: custom single-select listbox with option descriptions/icons, custom rows, search and platform styles (check on iOS, radio on Android).
  - `PageHeader` (nav bar with back button, title, subtitle and actions), `Alert` (info, warning, error, success banner with action and dismiss) and `ColorField` (native picker, validated `#RRGGBB`, presets).
  
  - Resets are zero-specificity: the element resets are now `:where(.tnu-root) :where(button, ...)`, so a host's own styles on bare elements (padding, background, border, focus outline) win regardless of stylesheet load order. Only `.tnu-*` classes style kit parts. A story and a visual baseline show a host-styled button next to kit buttons, and a test guards the selectors.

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
