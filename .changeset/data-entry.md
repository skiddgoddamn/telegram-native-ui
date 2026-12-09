---
"telegram-native-ui": minor
"create-telegram-native-ui": minor
---

Add the `telegram-native-ui/data` entry: `StatCard`, `StatGrid`, `Delta`, `Sparkline`, `AreaChart`, `Funnel`, `DataTable`, `MasterDetail`. They are implemented in the kit's own Telegram-native design language with `--tg-theme-*` tokens, own SVG charts and a lightweight table (no Recharts, no TanStack), strict-CSP safe (budget 5 kB gz).

BREAKING: the kit no longer targets tgui-dashboard or telegram-ui. The `--tgui--*` CSS variable alias layer is removed; use `--tg-*` / `--tnu-*`. Also fixes contrast of the muted `Badge` in light theme.
