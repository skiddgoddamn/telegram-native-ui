---
"telegram-native-ui": minor
"create-telegram-native-ui": minor
---

Native Telegram fidelity pass, driven by an audit against Telegram-iOS, Telegram-Android and Web A sources (values and file/line references in `docs/AUDIT-telegram-style.md`).

- Separate fallback palettes per platform and scheme (iOS, Android, Web/Desktop; light and dark) using Telegram's real defaults.
- BREAKING: `applyTheme` / `AppRoot` no longer nudge theme colors for WCAG contrast by default. Opt in with `<AppRoot ensureContrast>` or `applyTheme(app, el, { ensureContrast: true })`.
- Android list style (full-width sections, blue headers, plain icons, no chevrons, 50dp rows), Material switch, platform checkbox/radio, tabs in place of the segmented control; iOS radii 11, hairline separators. New `CellIcon`.
- Chat: Telegram bubble colors including light green outgoing, real tails, grouped corners (`joined`), meta/check colors, optional `wallpaper` on `ChatList`, unread dot on `VoiceMessage`.
- Composer: no focus ring, Android layout with `onEmoji` and paper-plane send; voice recording with a lock pill and padlock animation and a larger live mic that follows the finger.
- `usePopup().show` (native `showPopup`); `Modal` and `ActionSheet` restyled per platform and documented as fallbacks; toasts moved to the bottom; per-platform sheet titles, radii and heading weights.
