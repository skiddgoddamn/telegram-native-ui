# Migration to 0.53.0 (unified tokens)

One look on every platform. All metrics come from `tokens.css` (radius, height, type, motion, z-layers, shadow). `appearance="cabinet"` only overrides token values (Telegram Web A look) and adds layout from `cabinet.css`.

## What changed
- `data-platform` no longer branches CSS. iOS-like look everywhere.
- `soft.css` removed; `variant="soft"` is a deprecated no-op (dev warning). `data-variant` is no longer rendered.
- List separators run full width (`--tnu-sep-inset` and `--tnu-sep-inset-icon` are 0).
- Dark fallback palette uses Telegram blue (#3390ec); no violet in the kit. `CellIcon tone="purple"` stays.
- z-scale: raised/sticky/tabbar/sheet/modal, then pop 60, toast 70, tooltip 80.
- Cabinet section header: 14/500 sentence case. Cabinet icon tiles, modal anatomy variants and the desktop composer plane variant are gone (one anatomy).
- Real Telegram themeParams still win over the fallback palette.

## Behaviour forks are props now (`AppRoot`)
| prop | replaces | default |
| --- | --- | --- |
| `dismissibleToasts` | toast close button only in cabinet | follows appearance |
| `dialogCloseButton` | dialog close button only in cabinet | follows appearance |
| `dateLocale` | cabinet-only date locale | browser locale |

## Deprecated aliases (kept, remove in 1.0)
`--tnu-r-*` -> `--tnu-radius-*`; `--tnu-h-s/m/l` -> `--tnu-h-ctl-s/m/l`; `--tnu-cell-h` -> `--tnu-h-cell`; `--tnu-cell-title` -> `--tnu-fs-body`; `--tnu-font-size` -> `--tnu-fs-body`; `--tnu-ease-menu` -> `--tnu-ease`; `--tnu-shadow-card/pop` -> `--tnu-shadow-1/2`; `--tnu-ctl-r`, `--tnu-search-r` -> `--tnu-radius-ctl`.

## Overriding
Set tokens on `.tnu-root` (or any ancestor). Brand radius hook `--tnu-radius` / `--tnui-radius` still works on cell/card/btn. Do not override with raw hex/px in component CSS: `npm run lint` fails on hardcode in `styles.css`/`cabinet.css`.
