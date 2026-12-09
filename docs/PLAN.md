# Implementation plan (v0.1)

Decisions (from spec open questions): raw `window.Telegram.WebApp` adapter is first class; `registerWebApp()` lets
`@tma.js/sdk` users plug theirs in; no tgui-dashboard dependency or `--tgui--*` aliases (v0.2); data components live in the `/data` entry; own MIT SVG icons;
chat Markdown via `renderText` slot; Lottie/TGS in separate `/sticker` entry (lottie-web light canvas, lazy, optional peer).
Custom emoji pack `RestrictedEmoji` is fetched at runtime with the project's own bot token, never committed.

Layout: single package at repo root (tsc ESM output, subpaths `.`, `/hooks`, `/sticker`, `/server`, `/styles.css`),
`create-telegram-native-ui/` (CLI + `template/` Next 16 app, an npm workspace), Storybook in `.storybook` + `stories/`,
Playwright screenshot tests in `tests/`.

Tasks (each TDD: failing test -> implementation -> green -> commit)
1. Scaffold, tooling, LICENSE.
2. theme: toHexColor (hex/rgb/hsl/oklch), contrast, applyThemeParams -> CSS vars via CSSOM.
3. webapp adapter + hooks (feature detection, supported:false).
4. server: validateInitData (HMAC, TTL, timing-safe), buildCsp(nonce), TelegramScript.
5. CSS tokens/styles (ios/android, light/dark, safe area, reduced motion).
6. Components: primitives, wallet, chat, overlays, flows.
7. Sticker/CustomEmoji: tgs decode, lottie lazy, IntersectionObserver, reduced motion; server emoji-pack helper.
8. Storybook + Playwright screenshots (light/dark x ios/android) + visual iterations.
9. Starter (nonce CSP proxy.ts, initData route, routes) + CSP violation e2e.
10. Bundle size budget check, README (+ru), screenshots.
