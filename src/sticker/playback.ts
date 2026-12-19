import { createContext } from 'react';
/** False pauses every Sticker below on its first frame (lottie keeps its player, so playing again is instant). ProfileDeck uses it to run only the stamp that is showing. */
export const StickerPlayback = createContext(true);
