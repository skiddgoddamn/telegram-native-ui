---
"telegram-native-ui": minor
---

New `SessionList` (+ `SessionRow`, `SessionListHeader`, `SessionRowSkeleton`, `formatSessionTime`, `projectLabels`): a Telegram chat-list styled session list with a project selector at the top (duplicate folder names get a parent suffix), Telegram-style search, running/attention/unread indicators, press highlight without sticky hover on touch, and a skeleton variant.

`Composer` now has one morphing mic/send button. New props: `onDictate` (long-press send to dictate), `handle` (`appendTranscript`, `focus`), `onVoiceEvent`, `onVoiceStream`, `onHaptic`, `defaultValue`. Alt+Enter starts a locked dictation from the keyboard. New `folder` icon.
