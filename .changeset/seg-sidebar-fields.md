---
'telegram-native-ui': patch
---

SegmentedControl labels are centered in every item (display flex), so the text sits exactly over the thumb even when a host `button` rule sets `text-align`. Sidebar rows share one font size: it is set on `.tnu-sidebar` and the items inherit it (a host `button { font: inherit }` no longer shrinks expandable group rows; sub rows are 15px). Fields are visible on any surface: `.tnu-field__control` gets `--tnu-field-bg` (surface-2) and a 1px `--tnu-field-border`, hover darkens the border, and the inner input follows the control's radius and ignores host `input:hover` fills. Search fields use `--tnu-ctl-fill` = `--tnu-field-bg` by default with `--tnu-ctl-fill-hover` on hover, in light and dark. The filled-button fill can be set by the app: pass `theme={{ '--tnu-button': '#0974E4' }}` to AppRoot (default stays derived from `--tg-button`).
