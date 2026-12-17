---
"telegram-native-ui": patch
---

Input and other fields placed straight in a Section are now flat list rows (no grey box or border, hairline between rows), and a trailing action button is compact so the value and placeholder keep the width.

New `flush` prop on Page: keeps only the safe-area insets (no extra 12px top and bottom) so a full-bleed first block starts at the top edge.
