---
'telegram-native-ui': minor
---

ProfileDeck `transition="pageCurl"`: the top card curls away like a book page from the dragged edge (top or bottom corner by grab point), following the finger, with a cast shadow and a shaded backside over the flat next card; fling or buttons complete the curl, a short drag springs back. CSS transforms and clip-path only (geometry after StPageFlip, MIT); default transition under reduced motion. Pure helpers `curlGeometry`, `curlTarget`, `clipHalf` in deckPhysics.
