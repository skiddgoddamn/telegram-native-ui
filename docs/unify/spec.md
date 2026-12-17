# Token spec (draft, phase 1) for 0.53.0

Decisions applied (user): (1) reference = live Telegram clients + exact TGUI metrics; (2) ONE iOS-like look everywhere, no `data-platform` branching in styles, system font stack; (3) cabinet = Telegram Desktop/Web A density via token VALUES only, colors from themeParams/color-mix, no hex palette; (4) release 0.53.0 minor, old variants kept as deprecated aliases.

Sources: TGUI = `@telegram-apps/telegram-ui` 2.1.13, original module.css via its source map, full citations in the scratch dump `scratchpad/tgui-metrics.md` (file + selector for each number; excerpt copied below). "client" = Telegram live client. UPDATE 2026-12-17: cabinet column is now VERIFIED against live Web A (see `webA-metrics.md`, raw vars `webA/css-vars.json`). All 15 DECISIONS taken as recommended (R). Notable corrections vs the draft: Web A body is 16/24 (not 14), row title 16, subtitle 14, menu 14/500, no 600 weight, single-line row 52, input 48, buttons are pills, radii are superellipse (visual equivalents used), font is Roboto.

Machine-readable draft: `src/tokens.css` (not wired to components).

## Scales

| Group | Tokens | Mobile (iOS-like) | Cabinet (Desktop/Web A) | Source |
|---|---|---|---|---|
| space | `--tnu-space-1..6` | 4 8 12 16 20 24 | same | TGUI gaps 8/12/16/20/24; Cell iOS padding 16, Section header 16/8 |
| radius ctl | `--tnu-radius-ctl` | 12 | 8 (unverified; Web A `--border-radius-default-small` .5rem) | TGUI Button iOS m=12, FormInput iOS body=12, IconButton 12 |
| radius cell | `--tnu-radius-cell` | 12 | 10 (unverified) | TGUI Section iOS body 12 |
| radius card | `--tnu-radius-card` | 12 | 12 | kit r-card 12; TGUI Card is 20 (see DECISIONS #1) |
| radius sheet | `--tnu-radius-sheet` | 16 | 12 | TGUI Modal top 16 (Modal.module.css .wrapper) |
| radius chip/pill | `--tnu-radius-chip`, `-pill` | 10 / 999 | 8 / 999 | TGUI Chip 10 |
| bubble | `--tnu-radius-bubble` / `-tail` | 16 / 6 | same | kit; client bubbles ~15-16 |
| control height | `--tnu-h-ctl-s/m/l` | 36 / 42 / 50 | 28 / 36 / 44 (unverified) | TGUI Button s36 m42 l50 |
| cell height | `--tnu-h-cell`, `-icon` | 46 / 52 | 40 / 48 (unverified) | TGUI iOS Cell 12+22+12 = 46 |
| cell padding | `--tnu-cell-px/py/gap` | 16 / 12 / 16 | 12 / 8 / 12 | TGUI iOS Cell `0 16px`, middle `12px 0`, gap 16 |
| separator inset | `--tnu-sep-inset(-icon)` | 16 / 56 | 12 / 48 | derived: padding + 24 icon + 16 gap |
| tap target | `--tnu-tap` | 44 | 32 | Apple HIG 44; desktop pointer |
| font family | `--tnu-font` | system-ui stack: -apple-system, SF, Roboto, system-ui | same | decision 2; TGUI family `system-ui, -apple-system, BlinkMacSystemFont, "Roboto", "Apple Color Emoji", "Helvetica Neue", sans-serif` |
| type caption2 | `--tnu-fs/lh-caption2` | 11/13 | 11/14 | TGUI Caption2 (iOS lh 13) |
| type caption | | 13/16 | 12/16 | TGUI Caption1 iOS lh 16 |
| type subheadline | | 15/20 | 13/18 | TGUI Subheadline2 iOS 20; desktop (unverified) |
| type body (cell title, input, button l) | | 17/22 | 14/20 | TGUI Text iOS 17/22; user: Desktop/Web A 14-15px |
| title3 / 2 / 1 / large | | 20/25, 24/28, 28/34, 34/41 | 16/22, 20/26, 24/30, 34 not used | TGUI iOS line-heights |
| weights | `--tnu-w-*` | 400 / 500 / 600 / 700 | strong 500, display 600 | TGUI accent3/2/1 = 400/600/700 |
| shadow | `--tnu-shadow-1/2/3` | 0 1 2 / 0 4 16 / 0 12 32 -8 neutral black mix | same | TGUI section `0 1px 2px .1`; Card/Chip-elevated are lighter (.04-.05) |
| duration | `--tnu-dur-fast/dur/dur-slow` | 120 / 200 / 300ms | 120 / 150 / 220ms | kit dominant .12/.15/.2/.3; TGUI Tappable .15s |
| easing | `--tnu-ease`, `-out`, `-spring` | (.2,0,.2,1) / (.2,.8,.2,1) / (.34,1.56,.64,1) | same | kit `--tnu-ease-menu`, `--tnu-ease`, TGUI switch spring |
| press/disabled | `--tnu-press-opacity`, `--tnu-disabled` | .65 / .4 | 1 (hover wash instead) / .4 | TGUI iOS Tappable active .65, disabled .35-.4 |
| z layers | `--tnu-z-raised..tooltip` | 1 / 10 / 20 tabbar / 40 sheet / 50 modal / 60 toast / 70 tooltip | same | maps existing 1,2,3,5,10,20,30,39,40,50,60,80 |
| icon | `--tnu-icon-s/m/l`, stroke | 16 / 20 / 24, stroke 1.8 | same | icons.tsx default 1.8; chevron currently 2.4 |

## Component mapping (target, all from tokens)

- Button: height ctl-s/m/l; radius ctl; pad 0 space-4 (m: 14 in TGUI, use 16 or 14: DECISIONS #8); font sub (s,m) / body (l), weight strong; transition dur-fast/dur opacity+bg.
- Cell: min-height h-cell; padding cell-py/cell-px; gap cell-gap; title body w400..500; subtitle sub hint; chevron icon-m stroke 2 hint.
- Section: body radius cell; header caption caps hint (TGUI iOS) vs BotFather 18/28 bold (DECISIONS #2); footer caption hint, padding `space-2 space-4 0`.
- Input/Field: height h-ctl-l (48 min in TGUI) -> ctl-l 50 (DECISIONS #8); radius ctl; padding 12/16; font body; placeholder hint at .6.
- Chip: height 32 (kit) radius chip, font sub strong, pad `space-2 space-3`.
- Modal/Sheet: radius sheet top; grabber 36x4 r4; shadow-3; z sheet/modal.
- TabBar: floating pill kept (radius pill), z tabbar; adds one `--tnu-inset-tabbar` (to define in phase 2) for content padding.
- EmptyState (Placeholder): padding space-6 (TGUI 32), gap space-6, title title3 strong, description body hint, centered.
- Card: radius card, shadow-1/2, padding space-4.

## Colors

No new hex. Surfaces: existing `--tg-*` (+ BotFather fallbacks in `.tnu-root` for SSR/Storybook). Derived roles stay color-mix (`--tnu-pressed`, `--tnu-fill`, `--tnu-border`, `--tnu-accent-soft`...). Cabinet loses its hex `--tg-*` block (cabinet.css:6-8 and dark twin); outside Telegram it uses the same fallbacks (BotFather palette, see DECISIONS #3). Remaining literals to resolve: cell icon tone palette (16 hex), `#000/#fff` anchors in color-mix (allowed), toast/tooltip bg, bubble-out.

## TGUI excerpt (iOS column, reference)

Cell 46px single-line (pad 12, lh 22, gap 16, px 16); Section body r12, header `16px 16px 8px` caption caps; Button s36/m42/l50, r8 (m iOS 12, s 20), pad m `8 14`; FormInput body r12; Chip r10 pad `8 12`; Card r20 pad (shadow `0 32 64 .04`); Modal top r16 max-h 96% grabber 36x4; Tabbar item `8 12 4`, label Caption2 w600; Placeholder pad 32 gap 24; Switch 52x32 r16 thumb 28; type scale above. Full table: scratch `tgui-metrics.md`.


## Cabinet column, verified values (Web A, 2026-12-17)

radius ctl 16 / btn pill / cell 16 / card 24 / sheet 28 / chip 12; heights ctl 28/40/48, cell 52; cell pad 16/14/gap 16; type body 16/24, sub 14/20, caption 13/16, title3 20/30; weight strong 500; shadow-1 `0 1px 4px 5%`, shadow-2 `0 4px 20px -4px 16%`, shadow-3 `0 4px 8px 2px`; durations 100/150/300ms; press opacity 1 (hover wash text-secondary 8%, active 16%). Section header is 14/20/500 secondary sentence case (so DECISIONS #2 "caps 13 on cabinet" is superseded by the measured style for cabinet). Fallback palette (the one hex block, DECISIONS #3 B): bg #fff/#212121, secondary #f4f4f5/#0f0f0f, text #000/#fff, hint #6a6e72/#aaa, accent #3390ec/#3390ec, destructive #e53935, border #dadce0/#303030.
