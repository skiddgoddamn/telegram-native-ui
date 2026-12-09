---
"telegram-native-ui": minor
"create-telegram-native-ui": minor
---

Gaps found while integrating the kit into a real app.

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
