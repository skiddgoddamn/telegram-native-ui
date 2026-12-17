---
"telegram-native-ui": patch
---

TabBar is now `position: fixed` with its own bottom offset (gap + safe area) and publishes `--tnu-tabbar-space` on the root, which Page adds to its bottom padding so the end of a page is clear of the bar. New `ButtonCell` (accent or danger action row, optional icon): the way to put an action between Cells; a `Button` placed directly in a Section now renders as the same full-width Cell-style row (dev warning recommends `ButtonCell`); a primary Button belongs outside the list. Page and AppRoot clip sideways overflow (`overflow-x: clip`). On touch devices every text-entry control is at least 16px (`--tnu-fs-input-min`), so iOS and the Telegram WebView no longer zoom on focus. Tests for hostile host button/input resets on kit controls.

Selected Chip and Choice marks use the plain `--tg-button` (no darkening, as in Telegram), the filled-button token `--tnu-button` is the plain `--tg-button`, and the fallback palette outside Telegram is the iOS blue (`#007AFF` light, `#0A84FF` dark) for `--tg-button`, `--tg-link` and `--tg-accent`; Telegram themeParams still win. Core size budget 49 to 50 kB.
