---
"telegram-native-ui": minor
---

Opt-in `Section` prop `padded`: fields (`Input`, `DateField`, `Textarea`...), chip groups and other plain content placed directly in the section get the Cell side inset and 10px vertical padding in both appearances (Cells, lists and segmented controls keep their own padding). Opt-in `ChipGroup` prop `showLabel` renders `label` as a visible caption above the chips, styled like a field label (the group keeps `role="group"` and is named via `aria-labelledby`). Default rendering is unchanged.
