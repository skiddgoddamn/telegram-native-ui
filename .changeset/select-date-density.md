---
"telegram-native-ui": patch
"create-telegram-native-ui": patch
---

Select (list mode) and DateField now honour `density="compact"`: Select forwards it to ListboxSelect, DateField applies it to its field frame instead of leaking it onto the input.
