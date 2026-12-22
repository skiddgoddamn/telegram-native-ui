---
"telegram-native-ui": minor
"create-telegram-native-ui": minor
---

Layout system: one inset, one rhythm, blocks that space themselves, so an app no longer writes spacing CSS around kit components.

- New tokens `--tnu-inset` (16px; `--tnu-cell-px` follows it), `--tnu-stack-gap`, `--tnu-section-gap`, `--tnu-modal-px`, `--tnu-focus-ring`.
- `Section`: one gap between sections with or without a `List` (never a double one) and across neighbouring islands; a `Section` straight in a `Page` gets the page gutter; new `variant` (`card` | `fill` | `plain`), `fill` is automatic inside `Modal`, `BottomSheet`, `Drawer`, `Card` and `Popover`. The body is now the surface and rows are transparent on it: no page-coloured 1px line next to every hairline, no grey frame around a child with a margin.
- `Cell`: controls in `after` / `action` are centred, share one right edge (icon buttons of both sizes are aligned optically) and never make the row taller; long titles, values and trailing buttons wrap inside the row; a large custom title is no longer clipped vertically.
- `Badge`: `variant="soft" | "solid"` for status pills, extra attributes pass through, a long label truncates.
- `Modal` / `BottomSheet`: body blocks are spaced evenly, the dialog is never taller than the screen (the body scrolls), fields have one outline with a focus ring on the same frame, footer buttons keep their variant. On phones a `sheetOnPhone` dialog with a filled primary stacks its buttons full width.
- `SegmentedControl` keeps its track in a `Section` (same control on every surface).
- `PageHeader`: new `description` (wraps under the title); with `align="start"` the trailing action ends on the card edge.
- Embedded islands: overlays render in a body-level host that mirrors the island's theme (a clipped, transformed or unmounted host container no longer breaks a dialog); the portal target is re-resolved on every open; kit headings resist host `.page h2` / `.card p` rules.
- Buttons, chips, section headers and footers never leave their container.

Migration (visual changes, no API removed):

- `Modal` `actions`: a `<Button>` without `variant` is now a filled button, as everywhere else. For the old text-button look pass `variant="plain"` (the `dialog.*` helpers already do).
- A `Section` inside a `Modal`, sheet, drawer, `Card` or `Popover` is now a tinted group. Pass `variant="card"` for the old look.
- `SegmentedControl` in a `Section` has a track and an 8px margin. A `Section` directly in a `Page` is inset by 16px; sections stacked without a `List` are 12px apart. Remove your own margins, gaps and backgrounds around these.
- In the default (Telegram) appearance rows are separated by the hairline only, so a list is 1px shorter per row.
- CSS that relied on `.tnu-section__body > *` being painted with `--tg-section-bg`, or on the body being page-coloured, should set its own background.
