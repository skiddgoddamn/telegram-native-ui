---
"telegram-native-ui": minor
"create-telegram-native-ui": minor
---

Desktop and cabinet components, Telegram-styled from theme variables with iOS and Android variants.

- `AppShell` + `Sidebar`: responsive app layout with sections, icons, badges, an icon-only collapsed rail and a top bar slot. Below 840px the sidebar becomes an off-canvas drawer (or hides in favour of a `tabBar` slot with `mobileNav="tabbar"`).
- `Drawer`: modal side panel (focus trap, Esc, backdrop, footer slot).
- `Popover` and `Menu`: anchored dropdown with items, dividers, destructive and disabled entries, arrow/Home/End/type-ahead keys, Esc returning focus to the trigger.
- `DateField`: labelled native date input (tinted chip on iOS).
- `MultiSelect`: removable chips plus a checkmark listbox popover with keyboard support.
- `InlineEdit`: click-to-edit text, Enter or blur saves, Escape cancels, optional `validate`.
- `DataTable` for wide desktop tables: sticky header row, `maxHeight` for vertical scroll under it, `sticky` columns pinned while scrolling sideways.
- New icons: `calendar`, `menu`, `more`, `edit`.
