---
'telegram-native-ui': minor
---

AA contrast on the Telegram palettes without exceptions. Kit text now uses theme-derived roles instead of the raw theme colors: `--tnu-hint` and `--tnu-subtitle` (secondary text, mixed toward `--tg-text`), `--tnu-accent-text` (links, plain/tinted button labels, section headers), `--tnu-destructive-text` and `--tnu-button` (the fill of filled buttons, selected rows and badges is slightly darker than `--tg-button`). Secondary text and filled buttons therefore look a little darker than the raw Telegram colors; the hue follows the theme. The a11y suite now runs axe color-contrast on the Telegram mock host with no exclusion list (116 cases) and the 264 kit-palette cases pass without the old exception list.
