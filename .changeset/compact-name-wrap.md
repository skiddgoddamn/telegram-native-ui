---
"telegram-native-ui": minor
---

ProfileCard `variant="compact"`: the title (name, age, badge) is one inline flow that wraps to two lines with an ellipsis only at the end, no gap before ", age"; the info block uses `--tnu-profile-compact-info-h` as a minimum height so a row grows only when a name wraps. Scrollable Tabs fade out the edge that has more content on touch devices too.
