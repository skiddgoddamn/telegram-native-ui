---
'telegram-native-ui': minor
---

`Select` now renders the kit list (popover, keyboard, typeahead, filter box from 8 options) on mouse/trackpad devices and keeps the native picker on touch. New `picker` prop (`auto` default, `native`, `listbox`) forces either; `<option>` children work too; `onChange` still fires with a minimal event and `required` becomes `aria-required`. `ListboxSelect` gains typeahead and `required`. Use `picker="native"` to keep the previous behaviour on desktop.
