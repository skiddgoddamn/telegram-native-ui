---
'telegram-native-ui': patch
'create-telegram-native-ui': patch
---

`Tabs scrollable` and `FolderTabs` no longer scroll the page on mount or on change: the active tab is brought into view by moving only the strip itself (no `scrollIntoView`), so a strip below the fold stays where it is. Works the same in right-to-left.
