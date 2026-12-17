---
"telegram-native-ui": patch
---

Input and other fields placed straight in a Section are now flat list rows (no grey box or border, hairline between rows), and a trailing action button is compact so the value and placeholder keep the width.

New `flush` prop on Page: keeps only the safe-area insets (no extra 12px top and bottom) so a full-bleed first block starts at the top edge.

`ProfileDeck` gets `swipeOnly` (default false): the like and skip buttons stay in the DOM as visually hidden, focusable screen-reader actions and take no space below the stack; the deck announces `aria-keyshortcuts="ArrowLeft ArrowRight"`.

Fix: a `plain` ListboxSelect trigger styled by a host class (padding, border) kept losing to the kit button reset when the kit CSS loaded later, which stripped its left padding (Retensy cabinet selects after 0.55.0). The reset no longer runs on `plain` triggers.
