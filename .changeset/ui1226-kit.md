---
'telegram-native-ui': minor
'create-telegram-native-ui': minor
---

- `AddTile`: the "+ Add ..." tile for lists and grids (tile, row and hero forms, drag-and-drop files).
- `SortControl`: sort pill with field and direction menu. `Menu` items take `checked` (`menuitemradio`).
- `useHScroll` and mouse scrolling for scrollable `Tabs`, `FolderTabs` and `SegmentedControl`: wheel and drag, a drag never clicks.
- `Tabs variant="glass"` looks like glass on desktop: thinner surface, specular rim, raised lens under the active tab. Opaque without `backdrop-filter`, with reduced transparency and `glass={false}`. In a scrollable bar the surface moved to `.tnu-tabswrap--glass`.
- Rows, accordions and cards hover with an accent tint: the old grey equalled the page colour. New tokens `--tnu-row-hover`, `--tnu-row-press`.
