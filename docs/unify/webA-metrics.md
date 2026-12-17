# Telegram Web A metrics (live capture, 2026-12-17)

Source: https://web.telegram.org/a/ at 1280x800, light and dark (dark via `prefers-color-scheme` emulation, app theme = System). Read only: navigated Settings, General, Notifications, Edit profile (no edits), opened and cancelled the "Ask a Question" confirm (Esc). Values come from `getComputedStyle` on the live DOM and from the page stylesheets (rule text). Raw `:root` / `theme-dark` custom properties: `webA/css-vars.json`. Screenshots: `webA/*.png`.

Important context: this Web A build uses a "glass" design. Surfaces are translucent with `backdrop-filter`, and corners use `corner-shape: superellipse(2)` (menu bubble, settings islands, list buttons, modal dialog). A superellipse corner of radius R looks about 0.55-0.6 R of a normal border-radius, so the kit (plain `border-radius`) uses the visual equivalent, not the raw number. 1rem = 16px.

## Typography
| What | Value | Source |
|---|---|---|
| Font stack | `Roboto, -apple-system, BlinkMacSystemFont, "Apple Color Emoji", "Segoe UI", Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif` | `--font-family`, `body` |
| Base | 16px / 24px, 400 | `body` |
| Medium weight | 500 | `--font-weight-semibold: 500` (there is no 600) |
| List row title | 16/24, 400 | `.ListItem .multiline-item` |
| Row subtitle / checkbox subLabel | 14/16-20, 400, `--color-text-secondary` | `.Checkbox .subLabel` (.875rem/1rem) |
| Row current value | 15/16, secondary | `.settings-item__current-value` |
| Section header | 14/20, 500, secondary, sentence case, padding 0 16, margin-top 16 | settings section title div |
| Menu item | 14/24, 500 | `.MenuItem.compact` |
| Modal title | 20/30, 500 | `.modal-title` |
| Modal text | 16/24, 400 | `.modal-content` |
| Button label | 16/19.2, 500 (tiny: 14) | `.Button`, `.Button.tiny` |
| Slider option | 13 | `.RangeSlider .slider-option` |

## Radii (computed px; raw = rem tokens)
| What | Computed | Token / selector |
|---|---|---|
| default | 16 | `--border-radius-default` 1rem (inputs, radio/checkbox row hover) |
| default-small | 10 | `--border-radius-default-small` .625rem |
| default-tiny | 6 | `--border-radius-default-tiny` .375rem |
| list item button | 27.44 (superellipse) | `--border-radius-list-item` 1.715rem |
| menu bubble | 27.44 (superellipse) | `--border-radius-menu` 1.715rem |
| settings island (section body) | 41.17 (superellipse) | 1.5 x list-item, `.settings-main-scroll` island |
| modal dialog | 54.88 (superellipse) | `--border-radius-modal` 3.43rem |
| button | 28 (pill at h 40) | `--border-radius-button` 1.75rem; tiny 18 |
| MenuItem compact | 12 | `.MenuItem.compact` .75rem |
| cell icon tile | 10 | `.ListItem-main-icon` (30x30) |
| input / textarea | 16 | `.form-control` |
| checkbox box | 4 | `.Checkbox-main::before` |
| radio | 50% (20px) | `.Radio-main::before`, dot 10px |
| messages bubble | 15 (iOS 16) | `--border-radius-messages` |

## Heights, paddings, layout
| What | Value | Source |
|---|---|---|
| Left column | 320 wide, floating rounded panel | `#LeftColumn` |
| Single-line ListItem | 52 tall (icon 30 + padding), padding 0 16 0 12, icon margin-end 16 | `.ListItem-button`, `.ListItem-main-icon` |
| Multiline ListItem | 64-84 (text padding 12 0 14) | `.multiline-item` |
| Cell icon | 30x30, r10, glyph 24 (menu icon 20) | `.ListItem-main-icon` |
| Section body island | padding 8, margin-top 8, bg `rgba(bg,.72)` glass, shadow `0 1px 4px 0 #0000000d` + inset highlights | island |
| Radio / checkbox row | 48 min (checkbox `min-height: 3rem`), padding-left 52, hover `--color-interactive-element-hover` (text-secondary 8%) | `.Radio`, `.Checkbox` |
| Input | 48 tall, border 1px `--color-borders-input` (#dadce0 / #5b5b5a), padding 11 18, font 16/20, r16, transition `border-color .15s`; floating label pill r16 pad 0 8 | `.form-control`, `.input-group label` |
| Button (round icon) | 40x40, r50%; default round 48; tiny 36 (pill 28) | `.Button.smaller`, `.round`, `.tiny` |
| Modal confirm | 384 wide, pad 16 24 19, header pad 21 22 0, text buttons h35 pad 8 r28, accent colored | `.modal-dialog`, `.confirm-dialog-button` |
| Menu bubble | min-width 216 (13.5rem), pad 8 0 (computed 4 0 in compact), MenuItem h32 margin 2 4, radius 12 | `.Menu .bubble`, `.MenuItem.compact` |
| Checkbox | 20x20 box r4 border 2px; check icon 20 | `.Checkbox-main::before` |
| Switcher | track 34x14 r8, thumb 18x18 r12 border 2px | `.Switcher .widget` |
| RangeSlider | track 2px r2, thumb 12px | `.RangeSlider` |
| Toast | width 22rem, glass `color-mix(toast-bg 80%)` blur 8 | `.Notification` |

## Shadows, effects
- Island: `0 1px 4px 0 #0000000d` (`--shadow-island`).
- Menu: glass `0 .25rem 1.25rem -.25rem #00000029` (light) / `#0000007a` (dark) + 1px outline, `backdrop-filter: blur(20px) saturate(1.8)`.
- Modal dialog: `0 4px 8px 2px #72727240` (light, `--color-default-shadow`) / `#1010109c` (dark).
- Backdrop `--layer-blackout-opacity: .1`.

## Motion
- Hover / color: `.15s ease-in-out` (`ListItem-button`), `.1s ease` checkbox/radio, buttons `.2s` bg/color/opacity, modal `transform .2s, opacity .2s`.
- Menu: `.15s cubic-bezier(.2,0,.2,1)` (identical to kit `--tnu-ease`), close `.2s ease-in`.
- Slide / page: `--slide-transition .3s cubic-bezier(.25,1,.5,1)`, `--layer-transition .3s cubic-bezier(.33,1,.68,1)`.
- FAB: `transform .25s cubic-bezier(.34,1.56,.64,1)` (identical to kit spring).
- Press: menu item `transform: scale(.98)` on active; no opacity press.

## Palette (from `:root` / `.theme-dark`, light | dark)
background `#fff | #212121`; secondary bg `#f4f4f5 | #0f0f0f`; selected/hover `#f4f4f5 | #2c2c2c`; item-active `#ededed | #292929`; text `#000 | #fff`; secondary text `#707579 | #aaa`; placeholders `#a2acb4`; primary/accent `#3390ec | #8774e1` (dark default is violet; violet NOT adopted by user decision, kit uses #3390ec in dark too, contrast 4.9 on #212121); error `#e53935`; success/green `#00c73e`; warning `#fb8c00`; borders `#dadce0 | #303030`; input border `#dadce0 | #5b5b5a`; dividers `#c8c6cc | #3b3b3d`; toast `#202020`; interactive hover/active/rest = text-secondary at .08 / .16 / .12; skeleton `#21212126`; stars `#fa0`. Full list: `webA/css-vars.json`.

## Caveats
- Dark settings values are the stylesheet vars plus the computed dark island bg `rgb(33 33 33 / .7)`; sizes are theme independent.
- Settings main screen is a profile page with island sections; the classic flat list (old Web A) no longer exists in this build.
- Switch measured from CSS rule text only (no screen in Settings uses `.Switcher`; Notifications use Checkbox).

## Glass (live, 1280px, read-only scan of every element with backdrop-filter)

Everything glass uses ONE recipe: `backdrop-filter: blur(20px) saturate(1.8)`. Found only on three surfaces (main view, burger menu, chat context menu, settings view re-checked: no glass on settings headers, islands, rows, search field or section headers; settings only shows the same tab list/FAB plus a 24px banner with blur(10px)).

| surface | selector | bg light | bg dark | radius | edge / shadow | z |
| --- | --- | --- | --- | --- | --- | --- |
| folder TabList (floating) | `div.TabList` | `#fff` at .72 | `#212121` at .70 | 24 (superellipse 1) | `0 10px 20px -10px rgba(0,0,0,.08)`, no edge | auto |
| FAB / primary round button | `button.Button.primary` (48) | accent at .80 | accent at .80 | 50% | inset `0 1px 0 #fff@.25`, `0 4px 20px -4px rgba(0,0,0,.16)`, ring `0 0 0 1px rgba(0,0,0,.03)` | auto/2 |
| burger + context menu | `div.bubble.menu-container` | `rgba(255,255,255,.733)` | `rgba(33,33,33,.867)` | 27.44 (superellipse 2) | inset glow stack, see below, plus drop `0 4px 20px -4px` (light .16 / dark .48) | 21 |
| search field | `.SearchInput` | `#fff` at .72 | n/a | 22 | none, `backdrop-filter: none` (translucent only) | |
| banner above list | `div.AMmlY...` | amber | amber | 0 | blur(10px) | 2 |

Menu inset edge stack (light, as measured; dark is the same stack with white alphas halved: .10/.05/.07/.036/.031):
`inset 0 1px 0 #fff@.85, inset 0 -1px 0 #fff@.55, inset 0 10px 12px -10px #fff@.60, inset 0 -10px 12px -10px #fff@.38, inset 0 0 0 1px (hairline)`.
Menu item: height 32, radius 12, 14/500, transparent bg. Menu animation: `opacity .15s` and `transform .15s` with `cubic-bezier(.2,0,.2,1)`. Accent in dark was violet (#8774e1) here: NOT adopted, kit uses Telegram blue.

Not captured in read-only mode: composer (needs an open chat), tooltips, toasts, modal dialog backdrop (Contacts opened a panel, not a Modal). Kit uses the same recipe for those.

Kit tokens: `--tnu-glass-filter`, `--tnu-glass-a` (72% light, 78% dark, a bit more opaque than Web A's 70% for contrast on busy backgrounds), `--tnu-glass-a-menu` (80/87), `--tnu-glass-a-modal` (92), `--tnu-glass-k` (edge strength), `--tnu-glass-edge`, `--tnu-glass-shadow`. `@supports not (backdrop-filter)` makes all alphas 100%. Contrast check on a worst-case stripe background (yellow/magenta/cyan/black/white): tab text stays readable in both themes (`docs/unify/glass/cmp/Busy-*.png`).

## Money / wallet (live, read-only; opened via burger > Money, closed without any action)

Screens: `webA/glass/m-money-light.png`, `m-money-dark.png`, `m-settings-light.png`. Sticker/emoji section was intentionally not walked.
- Container: `<dialog>` 420 x 720, radius 54.88 (superellipse), shadow `0 10px 32px rgba(0,0,0,.18)`, opaque surface, no backdrop-filter. Title "Money" 18/22.5/500 centered; close and settings icon buttons 40 round, transparent.
- Balance card: 388 x 230, radius 28, background `linear-gradient(145deg, #5cc8ff 0%, #0088ff 46%, #0057c2 100%)` (blue, no violet), inner edge `inset 0 1px 0 rgba(120,214,255,.35), inset 1px 0 0 rgba(120,214,255,.18), inset .6px -1px 1.2px rgba(0,0,0,.14)`, hover shadow `0 10px 26px -14px rgba(0,96,230,.6)` (transition `box-shadow .25s`). Amount: integer 25.4px/500 white, fraction 20.8px/500, currency label 20.8px/500 `#6ddcff`, fiat 15px/500 `#87efff`, owner name 15px/500 white, address columns 11.5px `rgba(5,90,196,.8)`. Floating collectible stickers around the amount.
- Action buttons: "Add Funds", "Send": 189 x 48, radius 28 (pill), fill `#3390ec`, text white 16/500, transition `.2s` background/color/opacity.
- Promo row ("Earn ~15.1% per year"): white island, title 16/20/500, subtitle 14/16 `#707579`, green round icon 40, chevron.
- Segmented tabs "Transactions | Collectibles": each 36 high, radius 20, pad 6/16, 16/24/500; inactive `#707579` (dark `#aaa`), active accent `#3390ec` with light accent wash.
- Transaction row: avatar 40 round (letter avatar 17/700 white), name 16/21/500, kind 14/20/400, item chip with 40 square thumbnail radius 10, item name 14/18/500, caption 14/18 `#707579`, date 14/20 `#707579`, amount right: green `+1 item`, plain black `-1 item`, 16/500. Rows sit in one white island (radius 27) with no hairlines between, ~12px vertical rhythm.
- Take-aways used in the kit: one blue gradient card pattern, pill primary buttons in pairs with 8px gap, segmented tabs radius 20, tight list rows in a single island, sheet/dialog radius 54.88 corner (kit uses 28 plain radius for the same visual).
