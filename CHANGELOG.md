# telegram-native-ui

## 0.81.1

### Patch Changes

- d18dda1: Checkbox with a visible label: the box is centred on the first line of the label at any font size; the label keeps a regular weight whatever the host sets on `label`

## 0.81.0

### Minor Changes

- ff019c7: Photo capture: `CameraCapture crosshair` draws thin centre lines on the guide frame (not part of the picture). `ImageViewer` takes `actions` (buttons under the picture), `dismissOutside` and `className`, moves focus into itself and returns it on close. `Cell beforeAction` keeps a tappable `before` (a thumbnail) outside the row's tap area. `BeforeAfter` names its full-screen view after the picture.

## 0.80.3

### Patch Changes

- 405ba0d: SegmentedControl: on touch devices every segment is at least 44px tall (`--tnu-tap-min`), in one row and in wrapped rows. Mouse layouts are unchanged.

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

### Minor Changes

- Taking product photos: `CameraCapture` (full-screen viewfinder, guide frame, shutter, hint; offers the phone camera through a file picker when there is no access) and `downscaleImage` from `telegram-native-ui/camera`; `BarcodeScanner` for 1D codes from `telegram-native-ui/barcode` (`BarcodeDetector`, otherwise the optional peer `@zxing/library`, loaded lazily); `Thumb` with a sending status and `BeforeAfter` with visible transparency; `camera` and `barcode` icons.

## 0.78.0

### Minor Changes

- b40a463: `Section variant="outline"`: a white group with a hairline border and an accent tint on the checked row, for choice lists on a dialog surface.

## 0.77.0

### Minor Changes

- 32337f7: Web cabinet layout: `AppShell contained` (one content column, stable scrollbar gutter, flush tables) and `cardHeader` (PageHeader as a card), `SidebarUser action`, `logout` icon, `Column fit` in DataTable.

## 0.76.0

### Minor Changes

- ddada16: `ChannelPreview`: `hideHeader` leaves only the posts and the footer.

## 0.75.0

### Minor Changes

- eea4a7e: `ChannelPreview`: a Telegram-style channel widget (avatar, name, action, latest posts with a clamped text, thumbnail and meta, footer), with a `compact` layout for sidebars.

## 0.74.1

### Patch Changes

- 74031ef: `Modal` with `sheetOnPhone` fits the visual viewport while the on-screen keyboard is up (iOS Safari), so the footer button stays reachable.

## 0.74.0

### Minor Changes

- fe09073: AppShell: new `topbarOnDesktop` (default `true`); pass `false` when the sidebar already carries the brand and the bar is only a phone header. Cabinet appearance: the sticky top bar is now opaque (content no longer shows through it when scrolled). New `grip` icon for drag handles.

## 0.73.2

### Patch Changes

- 22e8ccc: `Select` keeps `fieldClassName` and `fieldStyle` when it draws the kit list (searchable, `picker="listbox"` or a mouse device).

## 0.73.1

### Patch Changes

- 672ba87: Cabinet appearance: the sticky sidebar footer is opaque inside AppShell, so long navigation no longer shows through it.

## 0.73.0

### Minor Changes

- 6ea255c: Chat pictures: `AttachmentStrip` (draft thumbnails with upload progress and remove, for `Composer notice`), `ImageGrid` (pictures inside a message) and `ImageViewer` (full screen, closes on Escape, the button or a tap outside).
  
  Also a `card` icon (bank card) for payment method rows.
  
  Migration: none required. Replace hand-made thumbnail rows and lightboxes with these.

## 0.72.0

### Minor Changes

- fff7d5e: Loading states without blinking and jumps:
  
  - A `Skeleton` that replaces another one (route placeholder, then page placeholder, then block placeholder) continues the fade-in and the shimmer instead of vanishing for the start delay. `useSkeletonPhase(ref)` gives the same to your own placeholder element.
  - `FormSkeleton`, `StatSkeleton`, `ChartSkeleton`: placeholders with the boxes of labelled inputs, `StatGrid` tiles and a fixed-height chart.
  - `SkeletonSwap`: placeholder, then content in one stable box. The content fades in once (opacity only); data that is ready on the first render shows at once.
  
  Migration: none required.

## 0.71.0

### Minor Changes

- 6ac66e4: `Tabs` now draws `Option.icon` (a kit icon name or any node, e.g. a brand logo) before the label in every variant.
  
  Migration: `icon` was already accepted by the type but ignored by `Tabs`. If you passed it and do not want it shown, remove it.

## 0.70.0

### Minor Changes

- 2e134dd: Three additions, nothing existing changes:
  
  - `CopyField`: a read-only value (link, token, address) with the Copy button inside the field. The value takes the free width and never wraps, so the button stays on its line on a phone. Props: `value`, `label`, `hint`, `mono`, `copyLabel`, `copiedLabel`, `onCopy(ok)`.
  - `MetaList`: inline facts in one line ("1 200 sent · 12 failed"). It wraps like text, and the separator dot never starts a line. Pass the facts as children, without your own dots.
  - `Checklist` and `ChecklistItem`: setup steps with a done mark, a title, an optional description, extra content (for example a `ProgressBar`) and a trailing `action`, which drops under the text on narrow widths.
  
  Migration: none required. If you built these by hand, replace the markup and drop the leading "· " from the strings you pass to `MetaList`.

## 0.69.0

### Minor Changes

- 662d582: `Rating`: star score. With `onChange` it is a keyboard-friendly radio group, without it a read-only score with fractional fill and an optional caption.

## 0.68.1

### Patch Changes

- a05a0d3: Fix see-through popovers in production builds: `-webkit-backdrop-filter` is now written before `backdrop-filter` everywhere (minifiers such as lightningcss dropped the standard property in the other order), and the menu popover (`.tnu-pop`) has an opaque background.

## 0.68.0

### Minor Changes

- 5540fdf: `StatGrid` gets `fit` (as many tiles per row as fit) and `flush` (no outer margin) props. A `plain` `ListboxSelect` trigger now shrinks and truncates a long option label instead of widening the page.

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

### Patch Changes

- 0a67603: The thin themed scrollbar now also applies to the page (html) scrollbar: the thumb colour no longer depends on `--tnu-hint` being defined inside `.tnu-root`.

## 0.66.0

### Minor Changes

- 3e75771: ProfileCard `variant="compact"`: the title (name, age, badge) is one inline flow that wraps to two lines with an ellipsis only at the end, no gap before ", age"; the info block uses `--tnu-profile-compact-info-h` as a minimum height so a row grows only when a name wraps. Scrollable Tabs fade out the edge that has more content on touch devices too.

## 0.65.0

### Minor Changes

- e4dad20: ProfileCard `highlight` (opt-in): a static gradient ring around the card from `{ stops, angle?, width?, glow? }`, also on the compact variant and inside ProfileDeck. Invalid colors are ignored; no animation, filter or per-frame work.

## 0.64.0

### Minor Changes

- 319e4c9: ProfileDeck default transition: the card follows the finger in 2D (turning about its bottom edge) and a commit throws it along the release direction, diagonally, with extra spin (`throwDirection`, `velocity2`, `THROW_SPIN`). Per frame only the top card's transform is written (stamp opacity in 0.1 steps); the next card scales in by a CSS transition toggled once per gesture, the sheen is frozen while the card moves, drag stamps are static (no scale, no drop-shadow filter) and drag stickers hold their first frame (the commit pop plays). `transition="pageCurl"` stays available as opt-in. Reduced motion (reported by some iOS WebViews) no longer freezes the deck: the card still follows the finger and a gesture still throws; only button and key swipes cross-fade. The sheen layers drop `will-change` (fewer compositing layers per card on iOS).
- 319e4c9: Global thin scrollbars for mouse pointers (`@media (pointer: fine)`): 6px rounded thumb from `--tnu-hint`, transparent track, no arrows; `scrollbar-width: thin` and `scrollbar-color` for Firefox.

## 0.63.1

### Patch Changes

- d290f49: ProfileDeck performance on phones: per-frame writes go straight to transform/opacity of the moving elements (no custom properties on the cards, which restyled the whole card subtree every frame), the size is measured once per gesture, and only the stamp being shown plays its sticker (`StickerPlayback` context in `telegram-native-ui/sticker`, the other stamps hold their first frame).
  Sticker: the lottie chunk is imported once and retried once on failure, `preloadSticker` also warms it, and the fallback glyph gently bounces while the animation is unavailable (static under reduced motion).
  Cell trailing action: right inset equals the left one (--tnu-cell-px), no 6px pull-in.
  TabBar: tapping the already active tab replays its icon animation.
- 1d1642b: Docs, stories and tests use neutral example names (Acme, example paths); no behavior change.

## 0.63.0

### Minor Changes

- a07d5a1: ProfileDeck `transition="pageCurl"`: the top card curls away like a book page from the dragged edge (top or bottom corner by grab point), following the finger, with a cast shadow and a shaded backside over the flat next card; fling or buttons complete the curl, a short drag springs back. CSS transforms and clip-path only (geometry after StPageFlip, MIT); default transition under reduced motion. Pure helpers `curlGeometry`, `curlTarget`, `clipHalf` in deckPhysics.

### Patch Changes

- a07d5a1: ProfileDeck: the next card fades and scales in again while the top card is dragged (it stayed invisible until the swipe ended). Compact ProfileCard keeps the age visible: only the name truncates.
  Theme sync paints html and body with the background bar color (no white overscroll) and calls the bar setters only on clients that support them (6.1 / 7.10).

## 0.62.0

### Minor Changes

- 367bca8: ProfileDeck stamps: `stampVariants` (random variant per card and kind, passed to `renderStamp(kind, { variant, phase })`), `stampPop` (the committed stamp pops over the deck: appear, bounce, fade; also on buttons and arrow keys; a short fade under reduced motion), and the custom stamp keeps growing with the drag distance. `preloadSticker(src)` in `telegram-native-ui/sticker` warms the TGS cache.

## 0.61.0

### Minor Changes

- 3279166: ProfileCard `variant="compact"` (fixed-height grid tile: 1:1 photo, one name + age line with the badge at its end, one ellipsized subtitle line) and `overlay` (photo top-right slot). IconButton `variant="glass"` (round frosted button matching glass Tabs) and `badge` count (`badgeMax`, count in the accessible name). New `filter` icon.

## 0.60.0

### Minor Changes

- 1ff9517: ProfileDeck `likeButtonSide`: put the like button on either side independently of the swipe direction.
- 1ff9517: ProfileDeck `renderStamp(kind)`: custom stamp content (for example an animated emoji Sticker) centred on the card, popping in with the drag progress.

### Patch Changes

- 1ff9517: ProfileDeck: the next card stays fully hidden behind the top card at rest (clipped to its box, opacity 0) and fades/scales in only as the top card is dragged away.

## 0.59.0

### Minor Changes

- 9826b6a: Sheen reworked into a glossy photo finish: soft radial specular highlight, faint secondary reflection and light grain (no linear stripe), seeded per card (`seed` prop, `sheenPlacement`), drifting with drag and device tilt. ProfileDeck `sheen` now reaches the ProfileCards it renders and sits only on the photo, not over the whole card or details.

## 0.58.0

### Minor Changes

- 1d88a7b: ProfileDeck `actionsPlacement="fixed"` without `fill` (deck on a scrolling page with content below it): no empty gap under the card, and the Page's bottom padding clears the fixed bar.
  
  `ProfileCard` takes `aspect` ('3/4' | '1/1' | '4/5', default '3/4'), which it passes to its PhotoCarousel, so grids can show square photos.
  
  Skeletons that match the loaded layout with no layout shift:
  - `Skeleton` takes `delay` (ms, default 150, also inherited from skeleton containers): it stays an empty box of its final size until the delay, then fades in; under reduced motion it is static.
  - New `ProfileCardSkeleton` ({ aspect, chips, subtitle, highlights, like }), `ProfileDeckSkeleton` (same `fill`/`details`/`actionsPlacement`/`extra`/`swipeOnly` boxes as ProfileDeck), `CellSkeleton` ({ avatar 28/36/44/56, subtitle, after }), `CardSkeleton` ({ media: true | height px, subtitle }) and `SkeletonText`. All of them reuse the real component classes.
  - `SkeletonList` with `avatar`/`subtitle` renders CellSkeleton rows for use inside a Section.
  
  TabBar: the avatar `size` also accepts 30 and 32, and a new option `bare` hides the sliding pill while that tab is active, so the avatar ring alone marks it.
  
  TabBar options take `animatedIcon` (an inline SVG). Each time the tab becomes active, its icon pops and the slot gets `tnu-tabbar__icon--play` for ~700ms, so app CSS can animate parts of the SVG. The icon is static when inactive and under reduced motion.

## 0.57.0

### Minor Changes

- 65faf16: TabBar options take `avatar` ({ src, name, size 24/26/28 }): a round avatar with an initials fallback in the icon slot, and an accent ring on the active tab. They also take `hideLabel`: the label becomes visually hidden but stays the accessible name.

## 0.56.0

### Minor Changes

- 2b9a84b: ProfileDeck: physics-based Tinder-style swipes. The card follows the finger with a rotation about its bottom edge proportional to the drag, the next card rises and grows with it, release velocity decides (a fast flick throws below the threshold), the card is thrown off screen keeping its speed or springs back, stamps fade and scale in; transform/opacity only, one write per animation frame, buttons and arrow keys use the same throw, prefers-reduced-motion keeps a cross-fade. New optional `onCardTap(item)` (tap under 8px/300ms outside the card's own buttons) and opt-in `sheen` (glossy highlight that follows the drag and, without a permission prompt, device tilt). New `Sheen` component and `ProfileCard` `sheen` prop. `VerifiedBadge` takes an optional `icon` for a custom mark, sized `max(16px, 1.15em)` and centred with the text.
  
  ProfileDeck also gets `renderDetails(item)`, which puts the full profile under the photo and makes the card scroll vertically (a horizontal drag still swipes at any scroll position). It also gets `actionsPlacement="fixed"`, which pins like/skip/extra just above the TabBar (safe-area aware) and pads the card so its last content stays clear of the bar. `Tabs` gets `variant="glass"`, the Telegram chat-folder bar: a translucent blurred pill container with transparent item pills, the active pill filled grey, number badges, 44px items.

## 0.55.3

### Patch Changes

- 3d781bb: ProfileDeck: card stack with a next card that grows as the top card is dragged away, a top card that turns (rotateY with perspective) and tilts with the finger, spring release, cross-fade under prefers-reduced-motion, transform/opacity only. Touch axis lock (a horizontal swipe cancels touchmove, so the page never scrolls under it). New props: `fill` (deck fills the Page between header and TabBar), `likeDirection` (`'left'` mirrors gesture, fly-out, arrow keys, stamps and button order; `onSwipe` still reports `right` = like), `extraAction` (a third button between skip and like). Skip and like are 56px round buttons, extra slot is at least 44px.

## 0.55.2

### Patch Changes

- 347f97a: TabBar is now `position: fixed` with its own bottom offset (gap + safe area) and publishes `--tnu-tabbar-space` on the root, which Page adds to its bottom padding so the end of a page is clear of the bar. New `ButtonCell` (accent or danger action row, optional icon): the way to put an action between Cells; a `Button` placed directly in a Section now renders as the same full-width Cell-style row (dev warning recommends `ButtonCell`); a primary Button belongs outside the list. Page and AppRoot clip sideways overflow (`overflow-x: clip`). On touch devices every text-entry control is at least 16px (`--tnu-fs-input-min`), so iOS and the Telegram WebView no longer zoom on focus. Tests for hostile host button/input resets on kit controls.
  
  Selected Chip and Choice marks use the plain `--tg-button` (no darkening, as in Telegram), the filled-button token `--tnu-button` is the plain `--tg-button`, and the fallback palette outside Telegram is the iOS blue (`#007AFF` light, `#0A84FF` dark) for `--tg-button`, `--tg-link` and `--tg-accent`; Telegram themeParams still win. Core size budget 49 to 50 kB.

## 0.55.1

### Patch Changes

- ac1a74f: Input and other fields placed straight in a Section are now flat list rows (no grey box or border, hairline between rows), and a trailing action button is compact so the value and placeholder keep the width.
  
  New `flush` prop on Page: keeps only the safe-area insets (no extra 12px top and bottom) so a full-bleed first block starts at the top edge.
  
  `ProfileDeck` gets `swipeOnly` (default false): the like and skip buttons stay in the DOM as visually hidden, focusable screen-reader actions and take no space below the stack; the deck announces `aria-keyshortcuts="ArrowLeft ArrowRight"`.
  
  Fix: a `plain` ListboxSelect trigger styled by a host class (padding, border) kept losing to the kit button reset when the kit CSS loaded later, which stripped its left padding (cabinet selects after 0.55.0). The reset no longer runs on `plain` triggers.

## 0.55.0

### Minor Changes

- 5acea3a: One token source (`tokens.css`) for radii, heights, type, motion, z-layers and shadows. No `data-platform` branching: one iOS-like look everywhere. `appearance="cabinet"` is the Telegram Web A look via token overrides only. `soft.css` removed (`variant="soft"` is a deprecated no-op). Cabinet behaviour forks are now explicit `AppRoot` props (`dismissibleToasts`, `dialogCloseButton`, `dateLocale`). Old `--tnu-r-*`, `--tnu-h-*`, `--tnu-cell-h` and related tokens remain as deprecated aliases.
  
  Migration guide: [docs/unify/MIGRATION.md](https://github.com/skiddgoddamn/telegram-native-ui/blob/main/docs/unify/MIGRATION.md)

## 0.54.1

### Patch Changes

- 47fb416: Fix `Button stretched` / `FilePicker stretched` overflowing the right edge inside `Section padded` (width is now the inset width), and raise the ProfileDeck skip/like icon contrast (>= 3:1 in light and dark, default and soft).

## 0.54.0

### Minor Changes

- c868f72: Section `padded` now insets Buttons and FilePicker buttons by margin (side inset plus a gap between them) instead of padding the button itself. `FilePicker` gets `stretched`. `Button as="a"` no longer underlines its label. `DateWheels` gets `showLabel` (visible caption). `PhotoGridEditor` with no photos shows a full-row add tile.

## 0.53.0

### Minor Changes

- b802f31: Placeholder, EmptyState and ErrorState get a `fill` prop (vertically centred full-screen state). Buttons stacked in a Section keep an 8px gap. ProfileDeck action buttons sit on a neutral surface with theme-safe icon colours (skip icon contrast over 3:1 in light and dark). StatGrid no longer touches the element above it. Fields and chip groups placed straight in a Section get the Cell side inset, labels included.

## 0.52.2

### Patch Changes

- 2fefe85: Sticker: the static fallback is now sized to the sticker box (it collapsed to zero height under line-height 0, so the emoji vanished when the lottie download was blocked or slow) and a stalled download times out after 10 s into the fallback. A ProgressBar placed directly in a Page gets the same side inset as section headers.

## 0.52.1

### Patch Changes

- 8e74ded: Fix the 0.51.1 `fit` SegmentedControl rule: items now use `minmax(max-content, auto)` columns, so they size to their labels without being squeezed over each other (the previous `auto` columns made the 6-option scrolling row overlap).

## 0.52.0

### Minor Changes

- 5bf6239: Opt-in `Section` prop `padded`: fields (`Input`, `DateField`, `Textarea`...), chip groups and other plain content placed directly in the section get the Cell side inset and 10px vertical padding in both appearances (Cells, lists and segmented controls keep their own padding). Opt-in `ChipGroup` prop `showLabel` renders `label` as a visible caption above the chips, styled like a field label (the group keeps `role="group"` and is named via `aria-labelledby`). Default rendering is unchanged.

## 0.51.1

### Patch Changes

- 2848d35: A `fit` SegmentedControl with more than 5 options sizes each item to its label instead of making all items as wide as the longest one, and on phones it scrolls inside its row instead of overflowing it.

## 0.51.0

### Minor Changes

- 6b839d9: New SidebarUser account row for the Sidebar footer (avatar, name, hint; text hides in the rail). Cabinet sidebar footer is now transparent instead of a white box.

## 0.50.0

### Minor Changes

- 20c87a9: Soft variant and layout leftovers: selected `Chip` keeps its fill in `variant="soft"`, `TabBar` sticks to the bottom of short `Page`s (`margin-top: auto`), `FilePicker`/`UploadButton` get a `capture` prop (`'user' | 'environment' | boolean`), `Switch showLabel` rows inside a `Section` are padded in soft, `Onboarding` gets inline padding in soft, and `ProfileCard` photo height is capped (`--tnu-profile-photo-max`, default `62dvh`).

## 0.49.0

### Minor Changes

- ed21fc2: SegmentedControl overflow: mouse wheel scrolls it sideways (only when it overflows and not at the edge), the selected item smoothly reveals its neighbours (also with arrow keys), and soft edge fades show when more content exists on a side.

## 0.48.0

### Minor Changes

- 0fe3d77: DataTable `flush` prop: inside a padded card the table drops its own margin, background and edge padding so it lines up with the card content edge (fixes double indent of tables and mobile card rows in cabinet cards).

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

### Minor Changes

- a5be6d9: `IconButton` gets a `compact` prop: a 28px tap box instead of the fixed 44px one, for actions inside cards and rows (the `size` prop is only the icon size, so a 20px icon used to sit in a 44px circle).
  
  Also fixes the icon inside a `Chip` / `ToggleChip` sitting off the text baseline: the icon wrapper is now a centred flex item.

## 0.44.0

### Minor Changes

- 7ffea29: Add `useVisualViewport` (pins a chat layout to the iOS visual viewport via `--tnu-vvh`/`--tnu-vvt`), fix `.tnu-seg--scroll` stretching the page on phones, and keep composer and search inputs at 16px on touch screens so iOS does not zoom.

## 0.43.0

### Minor Changes

- 8eec776: Add `CardGrid` (responsive grid, `minItemWidth`/`gap`, min 2 columns), `openLink` / `openTelegramLink` helpers with `window.open` fallback, and `useShare().shareLink(url, text?)`. ProfileDeck now renders a card again when its key is removed in `onSwipe` and re-added right away (failed like).

## 0.42.0

### Minor Changes

- 862f9fd: Chip and ToggleChip get `size="m"` (as tall as a compact field, `--tnu-h-s`) for toolbars next to a search or a compact Select. Compact fields (`density="compact"`, including Select and ListboxSelect) now use the same `--tnu-ctl-fill` as SearchField and no frame, so a toolbar row has one fill in light and dark.

## 0.41.0

### Minor Changes

- 8d1fe1c: Dating/profile building blocks: PhotoCarousel, ProfileCard, swipeable ProfileDeck, PhotoGridEditor (1–6 photos, reorder, main photo) and useLocation (LocationManager, Bot API 8.0)

## 0.40.1

### Patch Changes

- 7bb1c6e: Select (list mode) and DateField now honour `density="compact"`: Select forwards it to ListboxSelect, DateField applies it to its field frame instead of leaking it onto the input.

## 0.40.0

### Minor Changes

- 537f197: `Cell` accepts `target` and `rel` for link rows; `target="_blank"` adds `rel="noopener noreferrer"` automatically.

## 0.39.0

### Minor Changes

- 8f63c98: New `PickerTrigger`: the closed button of a custom picker (calendar, time, any panel) drawn exactly like the `ListboxSelect` trigger, with `placeholder`, `icon`, `fit` and `compact`. Pair it with `Popover`.

## 0.38.0

### Minor Changes

- 2055c40: `ListboxSelect` can be labelled by its host: `label` is optional, with `aria-label`, `aria-labelledby` and `id` (the trigger id for `<label htmlFor>`). New `fit` for a content-width trigger in inline toolbars, plus `style` and `title`.

## 0.37.0

### Minor Changes

- 51332c6: `Select` now renders the kit list (popover, keyboard, typeahead, filter box from 8 options) on mouse/trackpad devices and keeps the native picker on touch. New `picker` prop (`auto` default, `native`, `listbox`) forces either; `<option>` children work too; `onChange` still fires with a minimal event and `ListboxSelect` gains typeahead. Use `picker="native"` to keep the previous behaviour on desktop.

## 0.36.0

### Minor Changes

- 642509a: SegmentedControl has one look everywhere in the native appearance: grey track, white thumb (lighter surface in dark), centred labels, and the same look with many options, which scroll sideways. The thumb now follows the real item box (unequal items, scrolled strips). New `fit` prop hugs the content instead of stretching over the row (still fills the row on phones).

## 0.35.0

### Minor Changes

- 0d40ec5: Doodle wallpaper accepts your own pattern: `--tnu-wallpaper-tile` (a `url()`), `--tnu-wallpaper-size`, and `--tnu-wallpaper-tile-dark` / `--tnu-wallpaper-size-dark` for the dark scheme. Defaults are the current kit pattern.

### Patch Changes

- 102eec0: SegmentedControl in dark: the active thumb is a clearly lighter surface with a hairline and a soft shadow, so the selected item no longer disappears on a near-black track.

## 0.34.1

### Patch Changes

- a08f763: SegmentedControl labels are centered in every item (display flex), so the text sits exactly over the thumb even when a host `button` rule sets `text-align`. Sidebar rows share one font size: it is set on `.tnu-sidebar` and the items inherit it (a host `button { font: inherit }` no longer shrinks expandable group rows; sub rows are 15px). Fields are visible on any surface: `.tnu-field__control` gets `--tnu-field-bg` (surface-2) and a 1px `--tnu-field-border`, hover darkens the border, and the inner input follows the control's radius and ignores host `input:hover` fills. Search fields use `--tnu-ctl-fill` = `--tnu-field-bg` by default with `--tnu-ctl-fill-hover` on hover, in light and dark. The filled-button fill can be set by the app: pass `theme={{ '--tnu-button': '#0974E4' }}` to AppRoot (default stays derived from `--tg-button`).

## 0.34.0

### Minor Changes

- ee5d39d: AA contrast on the Telegram palettes without exceptions. Kit text now uses theme-derived roles instead of the raw theme colors: `--tnu-hint` and `--tnu-subtitle` (secondary text, mixed toward `--tg-text`), `--tnu-accent-text` (links, plain/tinted button labels, section headers), `--tnu-destructive-text` and `--tnu-button` (the fill of filled buttons, selected rows and badges is slightly darker than `--tg-button`). Secondary text and filled buttons therefore look a little darker than the raw Telegram colors; the hue follows the theme. The a11y suite now runs axe color-contrast on the Telegram mock host with no exclusion list (116 cases) and the 264 kit-palette cases pass without the old exception list.
- d5dd2d6: Default theme aligned with measured Telegram Web A tokens (see docs/research/telegram-token-diff.md): search field 40px / 22px radius with a 2px accent focus ring, menu bubble 216-320px, desktop (tdesktop/web) menu items 32px with 12px radius, 2px 4px margin, weight 500 and a .15s hover; new tokens `--tnu-search-r`, `--tnu-hover`, `--tnu-disabled` (.5 instead of .45), `--tnu-dur`, `--tnu-menu-item-h`; switch transitions .15s / .2s. `Select` forwards `searchPlaceholder` and `emptyText` when `searchable`.

## 0.33.0

### Minor Changes

- 94bc5df: Base text size is now a token, `--tnu-font-size`, per platform: 17px on iOS (Telegram body text), 16px on Android and web, 14px on Telegram Desktop (unchanged there). Previously every root used 14px. Only inherited text changes (kit components set their own sizes); to keep the old look set `theme={{ '--tnu-font-size': '14px' }}` on `AppRoot`. `haptic()` no longer calls `navigator.vibrate` before the first user gesture, which removes the browser's "Blocked navigator.vibrate" console error.

## 0.32.0

### Minor Changes

- 148e492: Breaking (import path): `QrCode`, `encodeQr` and the QR types moved out of the main entry to `telegram-native-ui/qr` (main core JS 44.98 to 42.7 kB gz). Change `import { QrCode } from 'telegram-native-ui'` to `from 'telegram-native-ui/qr'`.
  
  Select: `placeholder` now renders a disabled first row while the value is empty, and `searchable` opens the filterable `ListboxSelect` list (needs `options` and a string `label`; use `onValueChange`). Checkbox: `indeterminate`. Chip: `tone="danger"` for invalid values. `NativeSelect` is exported for the plain native field.
  
  Tokens: the default theme now defines `--tnu-shadow-card`, `--tnu-surface-2/3`, `--tnu-border(-strong)`, `--tnu-shadow-pop`, `--tnu-primary-soft`, `--tnu-tint-text`, `--tnu-r-field`, `--tnu-ease-menu`, `--tnu-sep-inset(-icon)` (the kanban card shadow now shows in the default theme), plus theme-independent `--tnu-tap` (44), `--tnu-h-sm` (36) and `--tnu-h-xl` (48) used instead of the hard-coded `min-height` values. `npm run verify` runs `scripts/check-tokens.mjs`. Meta, transaction status and amount-currency text is slightly darker (mixed with the text color) to meet AA with an AA palette.

### Patch Changes

- c86e55d: Stacked overlays are coordinated through one stack: Esc closes only the top layer (a Menu inside a Modal, a ContextMenu inside a Drawer), the page scroll lock is ref-counted and released after the last overlay closes, only the top overlay traps Tab (hidden elements are skipped), and focus returns to the trigger. `useEscape` joins the same stack.
- 174f251: One chip system: MultiSelect chips use the shared `tnu-chip2` classes (`.tnu-chip` and `.tnu-chip__x` are removed) and `tnu-chip2--on` is defined once. Tabs and FolderTabs take `idPrefix` to link `role="tab"` and your `role="tabpanel"` through `id` and `aria-controls`. Menu, MultiSelect and Listbox options get a visible inset focus ring (also in forced-colors). The pinned ChatRow icon comes from the icon set (`pin`). Duplicate CSS rules merged (skeleton line, switch row text, slider, kanban).

## 0.31.3

### Patch Changes

- a52a389: Kit `input`, `textarea` and `select` fields reset against a host app's global `input, textarea, select { border; padding; background; ... }` rule, and the focus ring is no longer overridden by the button reset. The hostile-host check now covers buttons and form fields.

## 0.31.2

### Patch Changes

- 786e4d8: Every kit button now resets against a host app's global `button { border; padding; background; ... }` rule (one low-specificity reset at the top of the stylesheet). Fixes the Modal close X pushed off-center, grey rings around DataTable expand and menu buttons, and framed IconButtons. Adds a "Hostile host" story with a Playwright check.

## 0.31.1

### Patch Changes

- 8673192: IconButton `variant="field"` resets border, padding and shadow so a host stylesheet's global `button` rule cannot draw a frame around it.

## 0.31.0

### Minor Changes

- 790e701: SearchBar (search + trailing actions slot) and IconButton `variant="field"`: one toolbar scheme. Adds control-scale tokens `--tnu-h-s/m/l`, `--tnu-search-h`, `--tnu-ctl-r`, `--tnu-ctl-fill`; button, search, segmented, input and compact field now read them. Cabinet changes: search radius 18px pill becomes the shared 12px, input height 48px becomes 44px like the button.

## 0.30.0

### Minor Changes

- a336aaf: Drawer: add `sheetOnPhone` (under 600px the panel docks to the bottom as a sheet, like Modal).

## 0.29.1

### Patch Changes

- eb3d2c3: Scrollable Tabs: the sideways scroll arrows no longer pick up a host page's global button border and background.

## 0.29.0

### Minor Changes

- 23b49d8: Add `ContextMenu` (right click, long press, keyboard; opens at the pointer, red destructive items, dividers, icons; the click after a long press is swallowed), `FolderTabs` (Telegram chat folders: text tabs, sliding underline, unread counters, tab context menu) and a doodle SVG wallpaper (`ChatList wallpaper="doodle"` / `.tnu-wallpaper-doodle`, light and dark).

## 0.28.3

### Patch Changes

- 16ef2e4: DataTable: a table placed directly in a Section body (telegram appearance) fills the section instead of floating as a card inside a grey band; pager buttons no longer pick up a host page's global button border; sortable headers of end-aligned columns put the sort arrow before the text so the label lines up with the right-aligned values.

## 0.28.2

### Patch Changes

- c3380c7: DataTable: the pinned column shows its edge line only after the table is scrolled sideways, so it no longer reads as a glow on an unscrolled table.

## 0.28.1

### Patch Changes

- 8f7e652: DataTable: in `mobileCards` list mode (`column.mobile`) the `renderExpanded` toggle now sits in its own trailing grid column instead of dropping into an implicit row above the title.

## 0.28.0

### Minor Changes

- a8c2219: Add `ChatRow`, a Telegram chat-list row with avatar, title, preview, time, delivery ticks, unread badge, pin, online dot and an active state.

## 0.27.1

### Patch Changes

- cc77941: AreaChart bars are capped at 18px so sparse data does not draw fat columns.

## 0.27.0

### Minor Changes

- d2deaec: AreaChart: `kind: 'bar'` series (columns centred in their band), `smooth` lines, and the last x-axis label no longer clips at the right edge.

## 0.26.2

### Patch Changes

- e780fa2: `Badge` tone `warning` is soft amber (tinted background, amber text) like `success` and `danger`, instead of a solid orange pill.

## 0.26.1

### Patch Changes

- b79c6f0: Skeletons: SkeletonList rows and SkeletonTable cells are inset like real Cells and DataTable rows (cell padding, row height, separators), SkeletonCards gap, StatCard skeleton margin. StatCard `hint` links are styled (accent, no underline) instead of rendering as a bare browser link.

## 0.26.0

### Minor Changes

- e4718d8: AreaChart: `series[].fill` (default true). Set `false` on secondary series so several filled areas do not overlap: one area plus lines.

## 0.25.0

### Minor Changes

- 5b2a995: StatCard `info` slot, AreaChart period toggle (`periods`, `period`, `onPeriodChange`) and right axis (`series[].axis`, `formatRight`), DataTable `rowActive`, Funnel step `conversion` and `note`.

## 0.24.0

### Minor Changes

- 355ba73: Sidebar: expandable group items. `SidebarItem.children` turns an item into an inline expand/collapse group (button with `aria-expanded`, chevron, nested `role="group"` list). New props `expanded`, `defaultExpanded`, `onExpandedChange` (arrays of item values); parents of the active `value` open automatically. Works in both layouts: in the rail variant groups expand inside the panel or the collapsed-rail flyout (a leaf click navigates and closes the flyout); in an icon-only list sidebar, clicking a group expands the sidebar.

## 0.23.0

### Minor Changes

- 4ffdaea: Add `KanbanBoard` (draggable columns of cards, Alt+Arrow keyboard moves) and `DateRangePicker` (presets plus custom range) to `telegram-native-ui/data`.
- 4ffdaea: DataTable: `column.mobile` (`title` | `subtitle` | `value` | `hide`) turns `mobileCards` rows into compact Telegram list cells. KanbanBoard: columns share the width on desktop (min 248px) and the scrollbar is visible when more columns overflow.

### Patch Changes

- 4ffdaea: `AreaChart` measures its own width, so axis text and line widths stay true on wide (desktop) containers instead of scaling up with the 320px viewBox.

## 0.22.0

### Minor Changes

- 7782232: Controls inside section cards: SegmentedControl gets an inset track (4px around a compact 28px pill, card gutters when placed straight in a Section); a ProgressBar placed in a Section gets cell gutters and joins the cell above it without a separator; new ProgressBar `valueText` shows an absolute value (e.g. "1 040") instead of the percentage. Switch: the hidden input now sits above the track, so an `inline` Switch (not wrapped in a label) toggles on a real tap and app-global `input[type=checkbox]` styles cannot shrink it; the off track is neutral gray instead of red. Cells with a chevron leave room so the `after` value does not touch it.

## 0.21.1

### Patch Changes

- 92ef636: Modal `sheetOnPhone`: taller sheet (100dvh - 24px) and a grabber bar.

## 0.21.0

### Minor Changes

- 0d006d5: Modal: `sheetOnPhone` (docks to the bottom as a sheet under 600px; tall content scrolls inside the dialog).

## 0.20.3

### Patch Changes

- 59492f0: ListboxSelect `plain`: the trigger carries no kit flex, height or font-size, so the host class decides its layout regardless of stylesheet order.

## 0.20.2

### Patch Changes

- 89ded8c: ListboxSelect `plain`: the trigger sits directly in the host layout, the value fills the width and the chevron is a quiet 14px hint-coloured icon at the right edge.

## 0.20.1

### Patch Changes

- 9ad83b4: Fix: ListboxSelect `plain` is not overridden by the cabinet appearance field frame.

## 0.20.0

### Minor Changes

- c1521ff: ListboxSelect: `plain` (no field frame, the host styles the trigger) and `triggerClassName`.

## 0.19.0

### Minor Changes

- 8f589b4: Avatar: `hue` (0-6) pins the gradient instead of deriving it from `name`, and `initials` sets the letters. Use them when names hash to the same color or start with the same letter (Claude / Codex / Copilot).

## 0.18.1

### Patch Changes

- 5f7697b: Desktop widths: the chat feed now follows the composer column (`--tnu-composer-max`), Paywall and Onboarding are capped at 480px and centred, and seg/tabs/stepper/pager/accordion/tier/action-row/toast-action/icon-button got a pointer hover.

## 0.18.0

### Minor Changes

- 7cbcbc5: Textarea gets an opt-in `counter` prop (shows `length / maxLength` under the field). Pager now fits a 390px phone with a total label and siblings (tighter buttons under 430px).

## 0.17.0

### Minor Changes

- f515350: Tabs: `variant="pills"` and `wrap` (pill tabs that wrap on phones). AppRoot: `embedded` (inherit host font, size, background and height). Select: `options` and `onValueChange`. Modal: `onOpenChange` (`onClose` now optional). Fix: Composer `meta` row overflowed the container by its left offset.
- dd22a25: Added `Banner` (pinned strip: 2px accent line, accent title, hint text, optional action and close) and `DateWheels` (iOS-style month/day/year wheels with a highlight band, ISO `YYYY-MM-DD` value). `Cell` gets `multiple`: with `selected` it renders the same trailing check but exposes `role="checkbox"` for multi-choice lists. No breaking changes.

## 0.16.0

### Minor Changes

- 0796d61: SessionList / SessionRow: `timeLabel` on a session item replaces the computed date text (for example a localized "now" while it runs), and `density="compact"` renders one-line rows (state dot, title, right-aligned time, no avatar or preview) for wide desktop side panes, like an IDE session list.

## 0.15.0

### Minor Changes

- ef6e237: SessionItem `timeLabel`: replaces the date text of a session row (for example "now" for a session that is active right now). Without it the row keeps the Telegram-style time.

## 0.14.0

### Minor Changes

- a4c5a13: SessionList / SessionListHeader: new `onPickPath` and `labels.pickPath` add a "Choose a folder..." cell to the project sheet (a project that is not in the list yet), so apps need no extra bottom row under the list. The project selector also shows with a single project when `onPickPath` is set.

## 0.13.0

### Minor Changes

- 2e8b3a0: Cell `accent` prop (blue primary cell), Placeholder `level` prop, tinted success and danger badges with AA contrast.

## 0.12.0

### Minor Changes

- d60c216: Composer on desktop (pointer: fine, not iOS/Android): Send is a plain filled paper plane in the button color without a circle, like Telegram Desktop. The `meta` line now lives inside the bar and starts at the field's left edge (chips line up with the input); the bar content is centered with a max width (`--tnu-composer-max`, default 860px).

## 0.11.0

### Minor Changes

- 984c2a2: Composer: every control is now one 40px row unit (field, attach, send/mic, tools), so icons are centered on a one-line field and stay on the last line of a multi-line one. SessionList header: "New session" is a BotFather-style cell at the top (asks for a project in a sheet when several exist and none is filtered); the project filter is a compact accent row under the search.

## 0.10.0

### Minor Changes

- 6053a23: The default look now follows Telegram's official BotFather Mini App: 42/52px rows with 14/12px text, flat rows separated by a 1px gap, 8px group radius, 18px sentence-case section titles, 36x20 toggle, pill tabs and toast, 9x17 chevron. Colors still come from the user's Telegram themeParams (dark fallback = BotFather palette, new analogous light palette; derived tokens follow live themes). New: `SearchField`, `startPageTransition` (View Transitions), `Avatar size={34}`. The "cabinet" appearance is unchanged. Visual change for every screen: refresh screenshot baselines.

## 0.9.0

### Minor Changes

- bc99a60: `Composer`: new optional `hasAttachments`, `running` + `onStop` (Stop button), `maxVoiceMs`, `labels.stopRun`, and `ComposerHandle.stopRecording()` / `recording`. Defaults are unchanged.

## 0.8.1

### Patch Changes

- 99e35a4: Cabinet appearance final pass: flat full-height `Sidebar variant="rail"` with a `searchHint` kbd in the search slot; grey modal/drawer cards with the original widths; drawer focuses the first content field on open (not the close X); toasts get an optional `dismissible` close button (on by default in cabinet), a status dot, oldest-first order, and a provider-less toast host now picks up the cabinet appearance even when the first toast fires before `AppRoot` mounts; `MultiSelect layout="chips-above"` shows the total option count in "Add (n)" and hides its label and chevron in cabinet; menu, tooltip, segmented control, inline edit and skeleton polish.

## 0.8.0

### Minor Changes

- e91f3b8: New `SessionList` (+ `SessionRow`, `SessionListHeader`, `SessionRowSkeleton`, `formatSessionTime`, `projectLabels`): a Telegram chat-list styled session list with a project selector at the top (duplicate folder names get a parent suffix), Telegram-style search, running/attention/unread indicators, press highlight without sticky hover on touch, and a skeleton variant.
  
  `Composer` now has one morphing mic/send button. New props: `onDictate` (long-press send to dictate), `handle` (`appendTranscript`, `focus`), `onVoiceEvent`, `onVoiceStream`, `onHaptic`, `defaultValue`. Alt+Enter starts a locked dictation from the keyboard. New `folder` icon.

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
