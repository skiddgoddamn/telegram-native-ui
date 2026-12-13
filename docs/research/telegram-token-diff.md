# Kit vs Telegram Web A tokens (default theme)

Source: telegram-web-tokens.md (Web A, light, measured, kept outside the repo). Kit values are computed styles on the tdesktop platform in Storybook, measured before and after.

| item | Telegram Web A | kit before | kit now |
|---|---|---|---|
| search field height / radius | 40 / 22px | 42 / 8px | 40 / 22px (`--tnu-search-h`, `--tnu-search-r`) |
| search focus | 2px primary ring, border .15s | none | 2px accent inset ring, .15s |
| menu bubble width | 216-320px | 180-360px | 216-320px |
| menu bubble padding | 4px 0 | 6px 0 | 4px 0 on tdesktop/web |
| menu item | 32px, margin 2px 4px, radius 12, weight 500, hover .15s ease-in-out | 44px, full width, weight 400, no transition | same as Telegram on tdesktop/web; touch platforms keep 44/48px rows, weight 500 and the .15s hover |
| hover fill | rgba(112,117,121,.08) | hint 14% | `--tnu-hover` (menu items) |
| disabled | opacity .5 | .45 | `--tnu-disabled: .5` everywhere |
| switch transitions | track .15s, thumb .2s | .1s / .3s | .15s / .2s cubic-bezier(.33,1,.68,1) |
| focus-visible | 2px primary, offset 2 | same | unchanged |
| checkbox box | 20px, radius 4, 2px border | same | unchanged |

Deliberately not aligned (Web A "glass" desktop design, not the Mini App look the default theme follows): button radius 28px and height 48px, chat row 72px / radius 27px, folder tab pills (36px / 20px), switch 34x14 with an 18px bordered thumb, 27px menu bubble radius with backdrop blur, 41px column radius.

The duplicated dark palette blocks (`@media (prefers-color-scheme: dark)` and `[data-scheme="dark"]`) cannot be merged in plain CSS without `light-dark()` (Chrome 123 / Safari 17.5), which older Telegram webviews lack, so they stay.
