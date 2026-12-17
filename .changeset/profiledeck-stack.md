---
"telegram-native-ui": patch
---

ProfileDeck: card stack with a next card that grows as the top card is dragged away, a top card that turns (rotateY with perspective) and tilts with the finger, spring release, cross-fade under prefers-reduced-motion, transform/opacity only. Touch axis lock (a horizontal swipe cancels touchmove, so the page never scrolls under it). New props: `fill` (deck fills the Page between header and TabBar), `likeDirection` (`'left'` mirrors gesture, fly-out, arrow keys, stamps and button order; `onSwipe` still reports `right` = like), `extraAction` (a third button between skip and like). Skip and like are 56px round buttons, extra slot is at least 44px.
