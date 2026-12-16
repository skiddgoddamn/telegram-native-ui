---
"telegram-native-ui": minor
---

Soft variant and layout leftovers: selected `Chip` keeps its fill in `variant="soft"`, `TabBar` sticks to the bottom of short `Page`s (`margin-top: auto`), `FilePicker`/`UploadButton` get a `capture` prop (`'user' | 'environment' | boolean`), `Switch showLabel` rows inside a `Section` are padded in soft, `Onboarding` gets inline padding in soft, and `ProfileCard` photo height is capped (`--tnu-profile-photo-max`, default `62dvh`).
