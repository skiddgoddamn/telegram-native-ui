---
"telegram-native-ui": minor
---

Add `CardGrid` (responsive grid, `minItemWidth`/`gap`, min 2 columns), `openLink` / `openTelegramLink` helpers with `window.open` fallback, and `useShare().shareLink(url, text?)`. ProfileDeck now renders a card again when its key is removed in `onSwipe` and re-added right away (failed like).
