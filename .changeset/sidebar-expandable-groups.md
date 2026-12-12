---
"telegram-native-ui": minor
---

Sidebar: expandable group items. `SidebarItem.children` turns an item into an inline expand/collapse group (button with `aria-expanded`, chevron, nested `role="group"` list). New props `expanded`, `defaultExpanded`, `onExpandedChange` (arrays of item values); parents of the active `value` open automatically. Works in both layouts: in the rail variant groups expand inside the panel or the collapsed-rail flyout (a leaf click navigates and closes the flyout); in an icon-only list sidebar, clicking a group expands the sidebar.
