---
'telegram-native-ui': patch
---

One chip system: MultiSelect chips use the shared `tnu-chip2` classes (`.tnu-chip` and `.tnu-chip__x` are removed) and `tnu-chip2--on` is defined once. Tabs and FolderTabs take `idPrefix` to link `role="tab"` and your `role="tabpanel"` through `id` and `aria-controls`. Menu, MultiSelect and Listbox options get a visible inset focus ring (also in forced-colors). The pinned ChatRow icon comes from the icon set (`pin`). Duplicate CSS rules merged (skeleton line, switch row text, slider, kanban).
