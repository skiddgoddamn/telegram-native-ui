---
"telegram-native-ui": minor
---

`IconButton` gets a `compact` prop: a 28px tap box instead of the fixed 44px one, for actions inside cards and rows (the `size` prop is only the icon size, so a 20px icon used to sit in a 44px circle).

Also fixes the icon inside a `Chip` / `ToggleChip` sitting off the text baseline: the icon wrapper is now a centred flex item.
