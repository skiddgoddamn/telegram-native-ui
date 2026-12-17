---
"telegram-native-ui": minor
---

One token source (`tokens.css`) for radii, heights, type, motion, z-layers and shadows. No `data-platform` branching: one iOS-like look everywhere. `appearance="cabinet"` is the Telegram Web A look via token overrides only. `soft.css` removed (`variant="soft"` is a deprecated no-op). Cabinet behaviour forks are now explicit `AppRoot` props (`dismissibleToasts`, `dialogCloseButton`, `dateLocale`). Old `--tnu-r-*`, `--tnu-h-*`, `--tnu-cell-h` and related tokens remain as deprecated aliases.

Migration guide: [docs/unify/MIGRATION.md](https://github.com/skiddgoddamn/telegram-native-ui/blob/main/docs/unify/MIGRATION.md)
