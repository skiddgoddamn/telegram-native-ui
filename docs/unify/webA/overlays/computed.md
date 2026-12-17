# overlays zone: Web A computed (menus, modals, panels, search)

Method: for DOM-stable menus/modals getComputedStyle by selector (.bubble.open, dialog .modal-dialog); for the rest elementFromPoint. Theme switched via emulateMedia colorScheme.

## Screenshots (overlays/*.png, -light and -dark)
- attach-menu: composer attach menu (Photo or Video, File, Music, Checklist, Date, Article, Send Money). Translucent glass bubble above the composer, items with outline icons. Nothing clicked.
- msg-context-menu: right-click on incoming message: quick-reaction pill (emoji row + chevron) above, menu bubble (Reply, Copy Text, Pin, Forward, Select, red Delete).
- chat-context-menu: right-click on chat row: Open in New Tab, Quick Preview, Add to Folder, Mark as Unread, Unpin from Top, red Delete Chat; row is highlighted.
- burger-menu: main menu from left header: account row, Add Account, My Profile, Saved Messages, Contacts, News (New label), Money, Settings, More (submenu chevron).
- confirm-modal: Delete message confirm (title, text, Also delete for checkbox, CANCEL/DELETE text buttons, dimmed backdrop). Closed with Escape, nothing deleted.
- chat-search: (no computed rows, selectors did not match; screenshot only) in-chat search mode; the header becomes a search pill with calendar button.
- left-search: focus in left search: back arrow, outlined pill (accent border), tabs Chats/Channels/Apps/Posts, recent people strip card.
- emoji-panel: emoji/sticker/GIF panel bottom-anchored above composer (394x358, glass); emoji grid did not finish loading in the automated session so the screenshot shows the spinner and the footer tabs (emoji, stickers, GIF, backspace).
- sticker-panel: stickers tab: set strip, search pill with reactions, Trending Premium Stickers, Favorites, footer tabs. One screen only, nothing sent.

## Not captured
- Tooltips: Web A shows native title tooltips only (not capturable) on hover of toolbar icons; no custom tooltip surfaced.
- GIF tab: not opened (open-close only for stickers).

## Animations (document.getAnimations on open)
- Menu bubble open: opacity 150ms cubic-bezier(0.2,0,0.2,1) + transform 150ms cubic-bezier(0.2,0,0.2,1) (scale from anchor corner); close: opacity/transform 200ms ease-in.
- Message context menu: ReactionSelector bubble-small/bubble-big/items-wrapper opacity 150ms cubic-bezier(0.2,0,0.2,1); message item opacity 200ms ease-out; quick-reaction opacity 200ms ease.
- Button hover background 200ms ease (header icon buttons).
- Chat search: MiddleHeader search-active box-shadow/opacity/visibility 200ms ease-in-out; header-tools opacity 200ms; MiddleHeaderPanesIsland opacity 450ms cubic-bezier(0.25,1,0.5,1); SearchInput has-focus background/box-shadow/opacity 200ms ease-in-out.
- Modal (confirm / wallet): opacity 150ms ease on .Modal, transform 200ms ease on .modal-dialog, ripple 700ms linear.


## Computed styles

| element | property | light | dark | selector |
|---|---|---|---|---|
| attach-menu: Menu bubble | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `.bubble.open` |
| attach-menu: Menu bubble | background-color | `rgba(255, 255, 255, 0.733)` | `rgba(33, 33, 33, 0.867)` | `.bubble.open` |
| attach-menu: Menu bubble | backdrop-filter | `blur(20px) saturate(1.8)` | same | `.bubble.open` |
| attach-menu: Menu bubble | border-radius | `27.44px` | same | `.bubble.open` |
| attach-menu: Menu bubble | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `.bubble.open` |
| attach-menu: Menu bubble | font-size | `16px` | same | `.bubble.open` |
| attach-menu: Menu bubble | font-weight | `400` | same | `.bubble.open` |
| attach-menu: Menu bubble | line-height | `24px` | same | `.bubble.open` |
| attach-menu: Menu bubble | box-shadow | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.595686) 0px 10px` | `color(srgb 1 1 1 / 0.101961) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.0509804) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.0713725) 0px ` | `.bubble.open` |
| attach-menu: Menu bubble | padding | `4px 0px` | same | `.bubble.open` |
| attach-menu: Menu bubble | opacity | `1` | same | `.bubble.open` |
| attach-menu: Menu bubble | transition | `opacity 0.15s cubic-bezier(0.2, 0, 0.2, 1), transform 0.15s cubic-bezier(0.2, 0, 0.2, 1)` | same | `.bubble.open` |
| attach-menu: Menu bubble | size | `216x248` | same | `.bubble.open` |
| attach-menu: Menu item | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `.bubble.open .MenuItem` |
| attach-menu: Menu item | border-radius | `12px` | same | `.bubble.open .MenuItem` |
| attach-menu: Menu item | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `.bubble.open .MenuItem` |
| attach-menu: Menu item | font-size | `14px` | same | `.bubble.open .MenuItem` |
| attach-menu: Menu item | font-weight | `500` | same | `.bubble.open .MenuItem` |
| attach-menu: Menu item | line-height | `24px` | same | `.bubble.open .MenuItem` |
| attach-menu: Menu item | padding | `4px 12px 4px 4px` | same | `.bubble.open .MenuItem` |
| attach-menu: Menu item | opacity | `1` | same | `.bubble.open .MenuItem` |
| attach-menu: Menu item | transition | `transform 0.15s ease-in-out` | same | `.bubble.open .MenuItem` |
| attach-menu: Menu item | size | `208x32` | same | `.bubble.open .MenuItem` |
| attach-menu: Menu item icon | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `.bubble.open .MenuItem .icon` |
| attach-menu: Menu item icon | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `.bubble.open .MenuItem .icon` |
| attach-menu: Menu item icon | font-size | `20px` | same | `.bubble.open .MenuItem .icon` |
| attach-menu: Menu item icon | font-weight | `400` | same | `.bubble.open .MenuItem .icon` |
| attach-menu: Menu item icon | line-height | `20px` | same | `.bubble.open .MenuItem .icon` |
| attach-menu: Menu item icon | opacity | `1` | same | `.bubble.open .MenuItem .icon` |
| attach-menu: Menu item icon | transition | `all` | same | `.bubble.open .MenuItem .icon` |
| attach-menu: Menu item icon | size | `20x20` | same | `.bubble.open .MenuItem .icon` |
| msg-context-menu: Menu bubble | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `.bubble.open` |
| msg-context-menu: Menu bubble | border-radius | `27.44px` | same | `.bubble.open` |
| msg-context-menu: Menu bubble | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `.bubble.open` |
| msg-context-menu: Menu bubble | font-size | `16px` | same | `.bubble.open` |
| msg-context-menu: Menu bubble | font-weight | `400` | same | `.bubble.open` |
| msg-context-menu: Menu bubble | line-height | `24px` | same | `.bubble.open` |
| msg-context-menu: Menu bubble | opacity | `1` | same | `.bubble.open` |
| msg-context-menu: Menu bubble | transition | `opacity 0.15s cubic-bezier(0.2, 0, 0.2, 1), transform 0.15s cubic-bezier(0.2, 0, 0.2, 1)` | same | `.bubble.open` |
| msg-context-menu: Menu bubble | size | `216x210` | same | `.bubble.open` |
| msg-context-menu: Menu item | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `.bubble.open .MenuItem` |
| msg-context-menu: Menu item | border-radius | `12px` | same | `.bubble.open .MenuItem` |
| msg-context-menu: Menu item | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `.bubble.open .MenuItem` |
| msg-context-menu: Menu item | font-size | `14px` | same | `.bubble.open .MenuItem` |
| msg-context-menu: Menu item | font-weight | `500` | same | `.bubble.open .MenuItem` |
| msg-context-menu: Menu item | line-height | `24px` | same | `.bubble.open .MenuItem` |
| msg-context-menu: Menu item | padding | `4px 12px 4px 4px` | same | `.bubble.open .MenuItem` |
| msg-context-menu: Menu item | opacity | `1` | same | `.bubble.open .MenuItem` |
| msg-context-menu: Menu item | transition | `transform 0.15s ease-in-out` | same | `.bubble.open .MenuItem` |
| msg-context-menu: Menu item | size | `164x32` | same | `.bubble.open .MenuItem` |
| msg-context-menu: Menu item icon | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `.bubble.open .MenuItem .icon` |
| msg-context-menu: Menu item icon | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `.bubble.open .MenuItem .icon` |
| msg-context-menu: Menu item icon | font-size | `20px` | same | `.bubble.open .MenuItem .icon` |
| msg-context-menu: Menu item icon | font-weight | `400` | same | `.bubble.open .MenuItem .icon` |
| msg-context-menu: Menu item icon | line-height | `20px` | same | `.bubble.open .MenuItem .icon` |
| msg-context-menu: Menu item icon | opacity | `1` | same | `.bubble.open .MenuItem .icon` |
| msg-context-menu: Menu item icon | transition | `all` | same | `.bubble.open .MenuItem .icon` |
| msg-context-menu: Menu item icon | size | `20x20` | same | `.bubble.open .MenuItem .icon` |
| msg-context-menu: Reactions bar big | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `[class*=ReactionSelector__bubble-big]` |
| msg-context-menu: Reactions bar big | background-color | `rgba(255, 255, 255, 0.733)` | `rgba(33, 33, 33, 0.867)` | `[class*=ReactionSelector__bubble-big]` |
| msg-context-menu: Reactions bar big | backdrop-filter | `blur(20px) saturate(1.8)` | same | `[class*=ReactionSelector__bubble-big]` |
| msg-context-menu: Reactions bar big | border-radius | `0px 0px 16px 16px` | same | `[class*=ReactionSelector__bubble-big]` |
| msg-context-menu: Reactions bar big | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `[class*=ReactionSelector__bubble-big]` |
| msg-context-menu: Reactions bar big | font-size | `16px` | same | `[class*=ReactionSelector__bubble-big]` |
| msg-context-menu: Reactions bar big | font-weight | `400` | same | `[class*=ReactionSelector__bubble-big]` |
| msg-context-menu: Reactions bar big | line-height | `24px` | same | `[class*=ReactionSelector__bubble-big]` |
| msg-context-menu: Reactions bar big | box-shadow | `rgba(0, 0, 0, 0.16) 0px 4px 20px -4px, rgba(0, 0, 0, 0.03) 0px 0px 0px 1px` | `rgba(0, 0, 0, 0.48) 0px 4px 20px -4px` | `[class*=ReactionSelector__bubble-big]` |
| msg-context-menu: Reactions bar big | opacity | `1` | same | `[class*=ReactionSelector__bubble-big]` |
| msg-context-menu: Reactions bar big | transition | `opacity 0.15s cubic-bezier(0.2, 0, 0.2, 1), transform 0.15s cubic-bezier(0.2, 0, 0.2, 1)` | same | `[class*=ReactionSelector__bubble-big]` |
| msg-context-menu: Reactions bar big | size | `16x8` | same | `[class*=ReactionSelector__bubble-big]` |
| msg-context-menu: Reactions bar small | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `[class*=ReactionSelector__bubble-small]` |
| msg-context-menu: Reactions bar small | background-color | `rgba(255, 255, 255, 0.733)` | `rgba(33, 33, 33, 0.867)` | `[class*=ReactionSelector__bubble-small]` |
| msg-context-menu: Reactions bar small | backdrop-filter | `blur(20px) saturate(1.8)` | same | `[class*=ReactionSelector__bubble-small]` |
| msg-context-menu: Reactions bar small | border-radius | `50%` | same | `[class*=ReactionSelector__bubble-small]` |
| msg-context-menu: Reactions bar small | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `[class*=ReactionSelector__bubble-small]` |
| msg-context-menu: Reactions bar small | font-size | `16px` | same | `[class*=ReactionSelector__bubble-small]` |
| msg-context-menu: Reactions bar small | font-weight | `400` | same | `[class*=ReactionSelector__bubble-small]` |
| msg-context-menu: Reactions bar small | line-height | `24px` | same | `[class*=ReactionSelector__bubble-small]` |
| msg-context-menu: Reactions bar small | box-shadow | `rgba(0, 0, 0, 0.16) 0px 4px 20px -4px, rgba(0, 0, 0, 0.03) 0px 0px 0px 1px` | `rgba(0, 0, 0, 0.48) 0px 4px 20px -4px` | `[class*=ReactionSelector__bubble-small]` |
| msg-context-menu: Reactions bar small | opacity | `1` | same | `[class*=ReactionSelector__bubble-small]` |
| msg-context-menu: Reactions bar small | transition | `opacity 0.15s cubic-bezier(0.2, 0, 0.2, 1), transform 0.15s cubic-bezier(0.2, 0, 0.2, 1)` | same | `[class*=ReactionSelector__bubble-small]` |
| msg-context-menu: Reactions bar small | size | `8x8` | same | `[class*=ReactionSelector__bubble-small]` |
| msg-context-menu: Backdrop | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `.backdrop` |
| msg-context-menu: Backdrop | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `.backdrop` |
| msg-context-menu: Backdrop | font-size | `16px` | same | `.backdrop` |
| msg-context-menu: Backdrop | font-weight | `400` | same | `.backdrop` |
| msg-context-menu: Backdrop | line-height | `24px` | same | `.backdrop` |
| msg-context-menu: Backdrop | opacity | `1` | same | `.backdrop` |
| msg-context-menu: Backdrop | transition | `all` | same | `.backdrop` |
| msg-context-menu: Backdrop | size | `1280x900` | same | `.backdrop` |
| confirm-modal: Modal backdrop | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `dialog .modal-backdrop` |
| confirm-modal: Modal backdrop | background-color | `rgba(0, 0, 0, 0.25)` | same | `dialog .modal-backdrop` |
| confirm-modal: Modal backdrop | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `dialog .modal-backdrop` |
| confirm-modal: Modal backdrop | font-size | `16px` | same | `dialog .modal-backdrop` |
| confirm-modal: Modal backdrop | font-weight | `400` | same | `dialog .modal-backdrop` |
| confirm-modal: Modal backdrop | line-height | `24px` | same | `dialog .modal-backdrop` |
| confirm-modal: Modal backdrop | opacity | `1` | same | `dialog .modal-backdrop` |
| confirm-modal: Modal backdrop | transition | `all` | same | `dialog .modal-backdrop` |
| confirm-modal: Modal backdrop | size | `1280x900` | same | `dialog .modal-backdrop` |
| confirm-modal: Modal dialog | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `dialog .modal-dialog` |
| confirm-modal: Modal dialog | border-radius | `54.88px` | same | `dialog .modal-dialog` |
| confirm-modal: Modal dialog | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `dialog .modal-dialog` |
| confirm-modal: Modal dialog | font-size | `16px` | same | `dialog .modal-dialog` |
| confirm-modal: Modal dialog | font-weight | `400` | same | `dialog .modal-dialog` |
| confirm-modal: Modal dialog | line-height | `24px` | same | `dialog .modal-dialog` |
| confirm-modal: Modal dialog | box-shadow | `rgba(114, 114, 114, 0.25) 0px 4px 8px 2px` | `rgba(16, 16, 16, 0.61) 0px 4px 8px 2px` | `dialog .modal-dialog` |
| confirm-modal: Modal dialog | opacity | `1` | same | `dialog .modal-dialog` |
| confirm-modal: Modal dialog | transition | `transform 0.2s, opacity 0.2s` | same | `dialog .modal-dialog` |
| confirm-modal: Modal dialog | size | `360x234` | same | `dialog .modal-dialog` |
| confirm-modal: Modal title | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `dialog .modal-content > div > div:first-child` |
| confirm-modal: Modal title | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `dialog .modal-content > div > div:first-child` |
| confirm-modal: Modal title | font-size | `16px` | same | `dialog .modal-content > div > div:first-child` |
| confirm-modal: Modal title | font-weight | `400` | same | `dialog .modal-content > div > div:first-child` |
| confirm-modal: Modal title | line-height | `24px` | same | `dialog .modal-content > div > div:first-child` |
| confirm-modal: Modal title | opacity | `1` | same | `dialog .modal-content > div > div:first-child` |
| confirm-modal: Modal title | transition | `all` | same | `dialog .modal-content > div > div:first-child` |
| confirm-modal: Modal title | size | `312x28` | same | `dialog .modal-content > div > div:first-child` |
| confirm-modal: Modal text | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `dialog .modal-content p` |
| confirm-modal: Modal text | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `dialog .modal-content p` |
| confirm-modal: Modal text | font-size | `16px` | same | `dialog .modal-content p` |
| confirm-modal: Modal text | font-weight | `400` | same | `dialog .modal-content p` |
| confirm-modal: Modal text | line-height | `24px` | same | `dialog .modal-content p` |
| confirm-modal: Modal text | opacity | `1` | same | `dialog .modal-content p` |
| confirm-modal: Modal text | transition | `all` | same | `dialog .modal-content p` |
| confirm-modal: Modal text | size | `312x48` | same | `dialog .modal-content p` |
| confirm-modal: Checkbox row | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `dialog .Checkbox` |
| confirm-modal: Checkbox row | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `dialog .Checkbox` |
| confirm-modal: Checkbox row | font-size | `16px` | same | `dialog .Checkbox` |
| confirm-modal: Checkbox row | font-weight | `400` | same | `dialog .Checkbox` |
| confirm-modal: Checkbox row | line-height | `24px` | same | `dialog .Checkbox` |
| confirm-modal: Checkbox row | padding | `0px 0px 0px 52px` | same | `dialog .Checkbox` |
| confirm-modal: Checkbox row | opacity | `1` | same | `dialog .Checkbox` |
| confirm-modal: Checkbox row | transition | `all` | same | `dialog .Checkbox` |
| confirm-modal: Checkbox row | size | `348x48` | same | `dialog .Checkbox` |
| confirm-modal: Button row | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `dialog .dialog-buttons` |
| confirm-modal: Button row | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `dialog .dialog-buttons` |
| confirm-modal: Button row | font-size | `16px` | same | `dialog .dialog-buttons` |
| confirm-modal: Button row | font-weight | `400` | same | `dialog .dialog-buttons` |
| confirm-modal: Button row | line-height | `24px` | same | `dialog .dialog-buttons` |
| confirm-modal: Button row | opacity | `1` | same | `dialog .dialog-buttons` |
| confirm-modal: Button row | transition | `all` | same | `dialog .dialog-buttons` |
| confirm-modal: Button row | size | `312x35` | same | `dialog .dialog-buttons` |
| confirm-modal: Button Cancel | color | `rgb(255, 59, 48)` | `rgb(235, 85, 69)` | `dialog .dialog-buttons button:first-child` |
| confirm-modal: Button Cancel | border-radius | `28px` | same | `dialog .dialog-buttons button:first-child` |
| confirm-modal: Button Cancel | border | `0px none rgb(255, 59, 48)` | `0px none rgb(235, 85, 69)` | `dialog .dialog-buttons button:first-child` |
| confirm-modal: Button Cancel | font-size | `16px` | same | `dialog .dialog-buttons button:first-child` |
| confirm-modal: Button Cancel | font-weight | `500` | same | `dialog .dialog-buttons button:first-child` |
| confirm-modal: Button Cancel | line-height | `19.2px` | same | `dialog .dialog-buttons button:first-child` |
| confirm-modal: Button Cancel | padding | `8px` | same | `dialog .dialog-buttons button:first-child` |
| confirm-modal: Button Cancel | opacity | `1` | same | `dialog .dialog-buttons button:first-child` |
| confirm-modal: Button Cancel | transition | `background-color 0.2s, color 0.2s, opacity 0.2s` | same | `dialog .dialog-buttons button:first-child` |
| confirm-modal: Button Cancel | size | `72x35` | same | `dialog .dialog-buttons button:first-child` |
| confirm-modal: Button Delete (danger) | color | `rgb(51, 144, 236)` | `rgb(135, 116, 225)` | `dialog .dialog-buttons button:last-child` |
| confirm-modal: Button Delete (danger) | background-color | `rgba(47, 132, 217, 0.08)` | `rgba(124, 107, 207, 0.08)` | `dialog .dialog-buttons button:last-child` |
| confirm-modal: Button Delete (danger) | border-radius | `28px` | same | `dialog .dialog-buttons button:last-child` |
| confirm-modal: Button Delete (danger) | border | `0px none rgb(51, 144, 236)` | `0px none rgb(135, 116, 225)` | `dialog .dialog-buttons button:last-child` |
| confirm-modal: Button Delete (danger) | font-size | `16px` | same | `dialog .dialog-buttons button:last-child` |
| confirm-modal: Button Delete (danger) | font-weight | `500` | same | `dialog .dialog-buttons button:last-child` |
| confirm-modal: Button Delete (danger) | line-height | `19.2px` | same | `dialog .dialog-buttons button:last-child` |
| confirm-modal: Button Delete (danger) | padding | `8px` | same | `dialog .dialog-buttons button:last-child` |
| confirm-modal: Button Delete (danger) | opacity | `1` | same | `dialog .dialog-buttons button:last-child` |
| confirm-modal: Button Delete (danger) | transition | `background-color 0.2s, color 0.2s, opacity 0.2s` | same | `dialog .dialog-buttons button:last-child` |
| confirm-modal: Button Delete (danger) | size | `77x35` | same | `dialog .dialog-buttons button:last-child` |
| chat-context-menu: Menu bubble | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `.bubble.open` |
| chat-context-menu: Menu bubble | background-color | `rgba(255, 255, 255, 0.733)` | `rgba(33, 33, 33, 0.867)` | `.bubble.open` |
| chat-context-menu: Menu bubble | backdrop-filter | `blur(20px) saturate(1.8)` | same | `.bubble.open` |
| chat-context-menu: Menu bubble | border-radius | `27.44px` | same | `.bubble.open` |
| chat-context-menu: Menu bubble | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `.bubble.open` |
| chat-context-menu: Menu bubble | font-size | `16px` | same | `.bubble.open` |
| chat-context-menu: Menu bubble | font-weight | `400` | same | `.bubble.open` |
| chat-context-menu: Menu bubble | line-height | `24px` | same | `.bubble.open` |
| chat-context-menu: Menu bubble | box-shadow | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.595686) 0px 10px` | `color(srgb 1 1 1 / 0.101961) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.0509804) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.0713725) 0px ` | `.bubble.open` |
| chat-context-menu: Menu bubble | padding | `4px 0px` | same | `.bubble.open` |
| chat-context-menu: Menu bubble | opacity | `1` | same | `.bubble.open` |
| chat-context-menu: Menu bubble | transition | `opacity 0.15s cubic-bezier(0.2, 0, 0.2, 1), transform 0.15s cubic-bezier(0.2, 0, 0.2, 1)` | same | `.bubble.open` |
| chat-context-menu: Menu bubble | size | `216x214` | same | `.bubble.open` |
| chat-context-menu: Menu item | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `.bubble.open .MenuItem` |
| chat-context-menu: Menu item | border-radius | `12px` | same | `.bubble.open .MenuItem` |
| chat-context-menu: Menu item | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `.bubble.open .MenuItem` |
| chat-context-menu: Menu item | font-size | `14px` | same | `.bubble.open .MenuItem` |
| chat-context-menu: Menu item | font-weight | `500` | same | `.bubble.open .MenuItem` |
| chat-context-menu: Menu item | line-height | `24px` | same | `.bubble.open .MenuItem` |
| chat-context-menu: Menu item | padding | `4px 12px 4px 4px` | same | `.bubble.open .MenuItem` |
| chat-context-menu: Menu item | opacity | `1` | same | `.bubble.open .MenuItem` |
| chat-context-menu: Menu item | transition | `transform 0.15s ease-in-out` | same | `.bubble.open .MenuItem` |
| chat-context-menu: Menu item | size | `208x32` | same | `.bubble.open .MenuItem` |
| chat-context-menu: Menu item icon | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `.bubble.open .MenuItem .icon` |
| chat-context-menu: Menu item icon | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `.bubble.open .MenuItem .icon` |
| chat-context-menu: Menu item icon | font-size | `20px` | same | `.bubble.open .MenuItem .icon` |
| chat-context-menu: Menu item icon | font-weight | `400` | same | `.bubble.open .MenuItem .icon` |
| chat-context-menu: Menu item icon | line-height | `20px` | same | `.bubble.open .MenuItem .icon` |
| chat-context-menu: Menu item icon | opacity | `1` | same | `.bubble.open .MenuItem .icon` |
| chat-context-menu: Menu item icon | transition | `all` | same | `.bubble.open .MenuItem .icon` |
| chat-context-menu: Menu item icon | size | `20x20` | same | `.bubble.open .MenuItem .icon` |
| chat-context-menu: Menu item destructive | color | `rgb(255, 59, 48)` | `rgb(235, 85, 69)` | `.bubble.open .MenuItem.destructive` |
| chat-context-menu: Menu item destructive | border-radius | `12px` | same | `.bubble.open .MenuItem.destructive` |
| chat-context-menu: Menu item destructive | border | `0px none rgb(255, 59, 48)` | `0px none rgb(235, 85, 69)` | `.bubble.open .MenuItem.destructive` |
| chat-context-menu: Menu item destructive | font-size | `14px` | same | `.bubble.open .MenuItem.destructive` |
| chat-context-menu: Menu item destructive | font-weight | `500` | same | `.bubble.open .MenuItem.destructive` |
| chat-context-menu: Menu item destructive | line-height | `24px` | same | `.bubble.open .MenuItem.destructive` |
| chat-context-menu: Menu item destructive | padding | `4px 12px 4px 4px` | same | `.bubble.open .MenuItem.destructive` |
| chat-context-menu: Menu item destructive | opacity | `1` | same | `.bubble.open .MenuItem.destructive` |
| chat-context-menu: Menu item destructive | transition | `transform 0.15s ease-in-out` | same | `.bubble.open .MenuItem.destructive` |
| chat-context-menu: Menu item destructive | size | `208x32` | same | `.bubble.open .MenuItem.destructive` |
| burger-menu: Menu bubble | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `.bubble.open` |
| burger-menu: Menu bubble | background-color | `rgba(255, 255, 255, 0.733)` | `rgba(33, 33, 33, 0.867)` | `.bubble.open` |
| burger-menu: Menu bubble | backdrop-filter | `blur(20px) saturate(1.8)` | same | `.bubble.open` |
| burger-menu: Menu bubble | border-radius | `27.44px` | same | `.bubble.open` |
| burger-menu: Menu bubble | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `.bubble.open` |
| burger-menu: Menu bubble | font-size | `16px` | same | `.bubble.open` |
| burger-menu: Menu bubble | font-weight | `400` | same | `.bubble.open` |
| burger-menu: Menu bubble | line-height | `24px` | same | `.bubble.open` |
| burger-menu: Menu bubble | box-shadow | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.595686) 0px 10px` | `color(srgb 1 1 1 / 0.101961) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.0509804) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.0713725) 0px ` | `.bubble.open` |
| burger-menu: Menu bubble | padding | `4px 0px` | same | `.bubble.open` |
| burger-menu: Menu bubble | opacity | `1` | same | `.bubble.open` |
| burger-menu: Menu bubble | transition | `opacity 0.15s cubic-bezier(0.2, 0, 0.2, 1), transform 0.15s cubic-bezier(0.2, 0, 0.2, 1)` | same | `.bubble.open` |
| burger-menu: Menu bubble | size | `216x330` | same | `.bubble.open` |
| burger-menu: Menu item | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `.bubble.open .MenuItem` |
| burger-menu: Menu item | border-radius | `12px` | same | `.bubble.open .MenuItem` |
| burger-menu: Menu item | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `.bubble.open .MenuItem` |
| burger-menu: Menu item | font-size | `14px` | same | `.bubble.open .MenuItem` |
| burger-menu: Menu item | font-weight | `500` | same | `.bubble.open .MenuItem` |
| burger-menu: Menu item | line-height | `24px` | same | `.bubble.open .MenuItem` |
| burger-menu: Menu item | padding | `4px 12px 4px 4px` | same | `.bubble.open .MenuItem` |
| burger-menu: Menu item | opacity | `1` | same | `.bubble.open .MenuItem` |
| burger-menu: Menu item | transition | `transform 0.15s ease-in-out` | same | `.bubble.open .MenuItem` |
| burger-menu: Menu item | size | `208x32` | same | `.bubble.open .MenuItem` |
| burger-menu: Menu item icon | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `.bubble.open .MenuItem .icon` |
| burger-menu: Menu item icon | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `.bubble.open .MenuItem .icon` |
| burger-menu: Menu item icon | font-size | `20px` | same | `.bubble.open .MenuItem .icon` |
| burger-menu: Menu item icon | font-weight | `400` | same | `.bubble.open .MenuItem .icon` |
| burger-menu: Menu item icon | line-height | `20px` | same | `.bubble.open .MenuItem .icon` |
| burger-menu: Menu item icon | opacity | `1` | same | `.bubble.open .MenuItem .icon` |
| burger-menu: Menu item icon | transition | `all` | same | `.bubble.open .MenuItem .icon` |
| burger-menu: Menu item icon | size | `20x20` | same | `.bubble.open .MenuItem .icon` |
| left-search: Search pill | color | `rgba(112, 117, 121, 0.5)` | `rgba(170, 170, 170, 0.5)` | `.LeftMainHeader .SearchInput, .SearchInput` |
| left-search: Search pill | background-color | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | `.LeftMainHeader .SearchInput, .SearchInput` |
| left-search: Search pill | border-radius | `22px` | same | `.LeftMainHeader .SearchInput, .SearchInput` |
| left-search: Search pill | border | `2px solid rgb(51, 144, 236)` | `2px solid rgb(135, 116, 225)` | `.LeftMainHeader .SearchInput, .SearchInput` |
| left-search: Search pill | font-size | `16px` | same | `.LeftMainHeader .SearchInput, .SearchInput` |
| left-search: Search pill | font-weight | `400` | same | `.LeftMainHeader .SearchInput, .SearchInput` |
| left-search: Search pill | line-height | `24px` | same | `.LeftMainHeader .SearchInput, .SearchInput` |
| left-search: Search pill | padding | `0px 3px 0px 0px` | same | `.LeftMainHeader .SearchInput, .SearchInput` |
| left-search: Search pill | opacity | `1` | same | `.LeftMainHeader .SearchInput, .SearchInput` |
| left-search: Search pill | transition | `opacity 0.3s cubic-bezier(0.33, 1, 0.68, 1)` | same | `.LeftMainHeader .SearchInput, .SearchInput` |
| left-search: Search pill | size | `196x44` | same | `.LeftMainHeader .SearchInput, .SearchInput` |
| left-search: Search input | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `#telegram-search-input` |
| left-search: Search input | border-radius | `22px` | same | `#telegram-search-input` |
| left-search: Search input | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `#telegram-search-input` |
| left-search: Search input | font-size | `16px` | same | `#telegram-search-input` |
| left-search: Search input | font-weight | `400` | same | `#telegram-search-input` |
| left-search: Search input | line-height | `20px` | same | `#telegram-search-input` |
| left-search: Search input | padding | `6px 9px 7px 11px` | same | `#telegram-search-input` |
| left-search: Search input | opacity | `1` | same | `#telegram-search-input` |
| left-search: Search input | transition | `border-color 0.15s` | same | `#telegram-search-input` |
| left-search: Search input | size | `105x40` | same | `#telegram-search-input` |
| emoji-panel: Panel surface (glass) | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.Loading` |
| emoji-panel: Panel surface (glass) | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.Loading` |
| emoji-panel: Panel surface (glass) | font-size | `16px` | same | `div.Loading` |
| emoji-panel: Panel surface (glass) | font-weight | `400` | same | `div.Loading` |
| emoji-panel: Panel surface (glass) | line-height | `24px` | same | `div.Loading` |
| emoji-panel: Panel surface (glass) | opacity | `1` | same | `div.Loading` |
| emoji-panel: Panel surface (glass) | transition | `all` | same | `div.Loading` |
| emoji-panel: Panel surface (glass) | size | `394x310` | same | `div.Loading` |
| emoji-panel: Panel surface (glass) | ancestor-bg | `rgba(255, 255, 255, 0.733) backdrop:blur(20px) saturate(1.8) [div.bubble.menu-container.custom-scroll 394x358, radius 27.44px]` | `rgba(33, 33, 33, 0.867) backdrop:blur(20px) saturate(1.8) [div.bubble.menu-container.custom-scroll 394x358, radius 27.44px]` | `div.Loading` |
| emoji-panel: Bottom tab bar | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `i.icon.icon-stickers` |
| emoji-panel: Bottom tab bar | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `i.icon.icon-stickers` |
| emoji-panel: Bottom tab bar | font-size | `24px` | same | `i.icon.icon-stickers` |
| emoji-panel: Bottom tab bar | font-weight | `400` | same | `i.icon.icon-stickers` |
| emoji-panel: Bottom tab bar | line-height | `24px` | same | `i.icon.icon-stickers` |
| emoji-panel: Bottom tab bar | opacity | `1` | same | `i.icon.icon-stickers` |
| emoji-panel: Bottom tab bar | transition | `all` | same | `i.icon.icon-stickers` |
| emoji-panel: Bottom tab bar | size | `24x24` | same | `i.icon.icon-stickers` |
| emoji-panel: Bottom tab bar | ancestor-bg | `rgba(255, 255, 255, 0.733) backdrop:blur(20px) saturate(1.8) [div.bubble.menu-container.custom-scroll 394x358, radius 27.44px]` | `rgba(33, 33, 33, 0.867) backdrop:blur(20px) saturate(1.8) [div.bubble.menu-container.custom-scroll 394x358, radius 27.44px]` | `i.icon.icon-stickers` |
| emoji-panel: Tab icon active (emoji) | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.SymbolMenu-footer` |
| emoji-panel: Tab icon active (emoji) | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.SymbolMenu-footer` |
| emoji-panel: Tab icon active (emoji) | font-size | `16px` | same | `div.SymbolMenu-footer` |
| emoji-panel: Tab icon active (emoji) | font-weight | `400` | same | `div.SymbolMenu-footer` |
| emoji-panel: Tab icon active (emoji) | line-height | `24px` | same | `div.SymbolMenu-footer` |
| emoji-panel: Tab icon active (emoji) | box-shadow | `rgba(0, 0, 0, 0.1) 0px -0.5px 0px 0px` | same | `div.SymbolMenu-footer` |
| emoji-panel: Tab icon active (emoji) | opacity | `1` | same | `div.SymbolMenu-footer` |
| emoji-panel: Tab icon active (emoji) | transition | `all` | same | `div.SymbolMenu-footer` |
| emoji-panel: Tab icon active (emoji) | size | `394x48` | same | `div.SymbolMenu-footer` |
| emoji-panel: Tab icon active (emoji) | ancestor-bg | `rgba(255, 255, 255, 0.733) backdrop:blur(20px) saturate(1.8) [div.bubble.menu-container.custom-scroll 394x358, radius 27.44px]` | `rgba(33, 33, 33, 0.867) backdrop:blur(20px) saturate(1.8) [div.bubble.menu-container.custom-scroll 394x358, radius 27.44px]` | `div.SymbolMenu-footer` |
| emoji-panel: Tab icon (stickers) | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `i.icon.icon-stickers` |
| emoji-panel: Tab icon (stickers) | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `i.icon.icon-stickers` |
| emoji-panel: Tab icon (stickers) | font-size | `24px` | same | `i.icon.icon-stickers` |
| emoji-panel: Tab icon (stickers) | font-weight | `400` | same | `i.icon.icon-stickers` |
| emoji-panel: Tab icon (stickers) | line-height | `24px` | same | `i.icon.icon-stickers` |
| emoji-panel: Tab icon (stickers) | opacity | `1` | same | `i.icon.icon-stickers` |
| emoji-panel: Tab icon (stickers) | transition | `all` | same | `i.icon.icon-stickers` |
| emoji-panel: Tab icon (stickers) | size | `24x24` | same | `i.icon.icon-stickers` |
| emoji-panel: Tab icon (stickers) | ancestor-bg | `rgba(255, 255, 255, 0.733) backdrop:blur(20px) saturate(1.8) [div.bubble.menu-container.custom-scroll 394x358, radius 27.44px]` | `rgba(33, 33, 33, 0.867) backdrop:blur(20px) saturate(1.8) [div.bubble.menu-container.custom-scroll 394x358, radius 27.44px]` | `i.icon.icon-stickers` |
| emoji-panel: Tab icon (GIF) | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `i.icon.icon-gifs` |
| emoji-panel: Tab icon (GIF) | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `i.icon.icon-gifs` |
| emoji-panel: Tab icon (GIF) | font-size | `24px` | same | `i.icon.icon-gifs` |
| emoji-panel: Tab icon (GIF) | font-weight | `400` | same | `i.icon.icon-gifs` |
| emoji-panel: Tab icon (GIF) | line-height | `24px` | same | `i.icon.icon-gifs` |
| emoji-panel: Tab icon (GIF) | opacity | `1` | same | `i.icon.icon-gifs` |
| emoji-panel: Tab icon (GIF) | transition | `all` | same | `i.icon.icon-gifs` |
| emoji-panel: Tab icon (GIF) | size | `24x24` | same | `i.icon.icon-gifs` |
| emoji-panel: Tab icon (GIF) | ancestor-bg | `rgba(255, 255, 255, 0.733) backdrop:blur(20px) saturate(1.8) [div.bubble.menu-container.custom-scroll 394x358, radius 27.44px]` | `rgba(33, 33, 33, 0.867) backdrop:blur(20px) saturate(1.8) [div.bubble.menu-container.custom-scroll 394x358, radius 27.44px]` | `i.icon.icon-gifs` |
| emoji-panel: Backspace button | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `i.icon.icon-delete-left` |
| emoji-panel: Backspace button | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `i.icon.icon-delete-left` |
| emoji-panel: Backspace button | font-size | `24px` | same | `i.icon.icon-delete-left` |
| emoji-panel: Backspace button | font-weight | `400` | same | `i.icon.icon-delete-left` |
| emoji-panel: Backspace button | line-height | `24px` | same | `i.icon.icon-delete-left` |
| emoji-panel: Backspace button | opacity | `1` | same | `i.icon.icon-delete-left` |
| emoji-panel: Backspace button | transition | `all` | same | `i.icon.icon-delete-left` |
| emoji-panel: Backspace button | size | `24x24` | same | `i.icon.icon-delete-left` |
| emoji-panel: Backspace button | ancestor-bg | `rgba(255, 255, 255, 0.733) backdrop:blur(20px) saturate(1.8) [div.bubble.menu-container.custom-scroll 394x358, radius 27.44px]` | `rgba(33, 33, 33, 0.867) backdrop:blur(20px) saturate(1.8) [div.bubble.menu-container.custom-scroll 394x358, radius 27.44px]` | `i.icon.icon-delete-left` |
| emoji-panel: Panel container | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.Spinner` |
| emoji-panel: Panel container | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.Spinner` |
| emoji-panel: Panel container | font-size | `16px` | same | `div.Spinner` |
| emoji-panel: Panel container | font-weight | `400` | same | `div.Spinner` |
| emoji-panel: Panel container | line-height | `24px` | same | `div.Spinner` |
| emoji-panel: Panel container | opacity | `1` | same | `div.Spinner` |
| emoji-panel: Panel container | transition | `all` | same | `div.Spinner` |
| emoji-panel: Panel container | size | `44x44` | same | `div.Spinner` |
| emoji-panel: Panel container | ancestor-bg | `rgba(255, 255, 255, 0.733) backdrop:blur(20px) saturate(1.8) [div.bubble.menu-container.custom-scroll 394x358, radius 27.44px]` | `rgba(33, 33, 33, 0.867) backdrop:blur(20px) saturate(1.8) [div.bubble.menu-container.custom-scroll 394x358, radius 27.44px]` | `div.Spinner` |
| sticker-panel: SymbolMenu bubble | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `.SymbolMenu .bubble` |
| sticker-panel: SymbolMenu bubble | background-color | `rgba(255, 255, 255, 0.733)` | `rgba(33, 33, 33, 0.867)` | `.SymbolMenu .bubble` |
| sticker-panel: SymbolMenu bubble | backdrop-filter | `blur(20px) saturate(1.8)` | same | `.SymbolMenu .bubble` |
| sticker-panel: SymbolMenu bubble | border-radius | `27.44px` | same | `.SymbolMenu .bubble` |
| sticker-panel: SymbolMenu bubble | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `.SymbolMenu .bubble` |
| sticker-panel: SymbolMenu bubble | font-size | `16px` | same | `.SymbolMenu .bubble` |
| sticker-panel: SymbolMenu bubble | font-weight | `400` | same | `.SymbolMenu .bubble` |
| sticker-panel: SymbolMenu bubble | line-height | `24px` | same | `.SymbolMenu .bubble` |
| sticker-panel: SymbolMenu bubble | box-shadow | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.595686) 0px 10px` | `color(srgb 1 1 1 / 0.101961) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.0509804) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.0713725) 0px ` | `.SymbolMenu .bubble` |
| sticker-panel: SymbolMenu bubble | opacity | `1` | same | `.SymbolMenu .bubble` |
| sticker-panel: SymbolMenu bubble | transition | `opacity 0.2s cubic-bezier(0.2, 0, 0.2, 1), transform 0.2s cubic-bezier(0.2, 0, 0.2, 1)` | same | `.SymbolMenu .bubble` |
| sticker-panel: SymbolMenu bubble | size | `394x358` | same | `.SymbolMenu .bubble` |
| sticker-panel: SymbolMenu main | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `.SymbolMenu-main` |
| sticker-panel: SymbolMenu main | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `.SymbolMenu-main` |
| sticker-panel: SymbolMenu main | font-size | `16px` | same | `.SymbolMenu-main` |
| sticker-panel: SymbolMenu main | font-weight | `400` | same | `.SymbolMenu-main` |
| sticker-panel: SymbolMenu main | line-height | `24px` | same | `.SymbolMenu-main` |
| sticker-panel: SymbolMenu main | opacity | `1` | same | `.SymbolMenu-main` |
| sticker-panel: SymbolMenu main | transition | `all` | same | `.SymbolMenu-main` |
| sticker-panel: SymbolMenu main | size | `394x310` | same | `.SymbolMenu-main` |
| sticker-panel: SymbolMenu footer | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `.SymbolMenu-footer` |
| sticker-panel: SymbolMenu footer | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `.SymbolMenu-footer` |
| sticker-panel: SymbolMenu footer | font-size | `16px` | same | `.SymbolMenu-footer` |
| sticker-panel: SymbolMenu footer | font-weight | `400` | same | `.SymbolMenu-footer` |
| sticker-panel: SymbolMenu footer | line-height | `24px` | same | `.SymbolMenu-footer` |
| sticker-panel: SymbolMenu footer | box-shadow | `rgba(0, 0, 0, 0.1) 0px -0.5px 0px 0px` | same | `.SymbolMenu-footer` |
| sticker-panel: SymbolMenu footer | opacity | `1` | same | `.SymbolMenu-footer` |
| sticker-panel: SymbolMenu footer | transition | `all` | same | `.SymbolMenu-footer` |
| sticker-panel: SymbolMenu footer | size | `394x48` | same | `.SymbolMenu-footer` |
| sticker-panel: Sticker search pill | color | `rgb(162, 172, 180)` | same | `div.eu5tEuNE` |
| sticker-panel: Sticker search pill | border | `0px none rgb(162, 172, 180)` | same | `div.eu5tEuNE` |
| sticker-panel: Sticker search pill | font-size | `16px` | same | `div.eu5tEuNE` |
| sticker-panel: Sticker search pill | font-weight | `400` | same | `div.eu5tEuNE` |
| sticker-panel: Sticker search pill | line-height | `24px` | same | `div.eu5tEuNE` |
| sticker-panel: Sticker search pill | padding | `0px 8px 0px 0px` | same | `div.eu5tEuNE` |
| sticker-panel: Sticker search pill | opacity | `1` | same | `div.eu5tEuNE` |
| sticker-panel: Sticker search pill | transition | `all` | same | `div.eu5tEuNE` |
| sticker-panel: Sticker search pill | size | `128x38` | same | `div.eu5tEuNE` |
| sticker-panel: Sticker search pill | ancestor-bg | `rgba(0, 0, 0, 0.063) [div.xPlAWytB 364x38, radius 19px]` | `rgba(255, 255, 255, 0.05) [div.xPlAWytB 364x38, radius 19px]` | `div.eu5tEuNE` |
| sticker-panel: Section title | color | `rgba(112, 117, 121, 0.75)` | `rgba(170, 170, 170, 0.75)` | `span.symbol-set-name` |
| sticker-panel: Section title | border | `0px none rgba(112, 117, 121, 0.75)` | `0px none rgba(170, 170, 170, 0.75)` | `span.symbol-set-name` |
| sticker-panel: Section title | font-size | `16px` | same | `span.symbol-set-name` |
| sticker-panel: Section title | font-weight | `500` | same | `span.symbol-set-name` |
| sticker-panel: Section title | line-height | `27px` | same | `span.symbol-set-name` |
| sticker-panel: Section title | opacity | `1` | same | `span.symbol-set-name` |
| sticker-panel: Section title | transition | `all` | same | `span.symbol-set-name` |
| sticker-panel: Section title | size | `194x27` | same | `span.symbol-set-name` |
| sticker-panel: Sticker set tabs strip | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `img.sticker-media.opacity-transition.slow` |
| sticker-panel: Sticker set tabs strip | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `img.sticker-media.opacity-transition.slow` |
| sticker-panel: Sticker set tabs strip | font-size | `16px` | same | `img.sticker-media.opacity-transition.slow` |
| sticker-panel: Sticker set tabs strip | font-weight | `400` | same | `img.sticker-media.opacity-transition.slow` |
| sticker-panel: Sticker set tabs strip | line-height | `24px` | same | `img.sticker-media.opacity-transition.slow` |
| sticker-panel: Sticker set tabs strip | opacity | `0` | same | `img.sticker-media.opacity-transition.slow` |
| sticker-panel: Sticker set tabs strip | transition | `opacity 0.3s` | same | `img.sticker-media.opacity-transition.slow` |
| sticker-panel: Sticker set tabs strip | size | `30x30` | same | `img.sticker-media.opacity-transition.slow` |
| sticker-panel: Sticker set tabs strip | ancestor-bg | `rgba(255, 255, 255, 0.733) backdrop:blur(20px) saturate(1.8) [div.bubble.menu-container.custom-scroll 394x358, radius 27.44px]` | `rgba(33, 33, 33, 0.867) backdrop:blur(20px) saturate(1.8) [div.bubble.menu-container.custom-scroll 394x358, radius 27.44px]` | `img.sticker-media.opacity-transition.slow` |
| sticker-panel: Active set button | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `i.icon.icon-star-regular` |
| sticker-panel: Active set button | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `i.icon.icon-star-regular` |
| sticker-panel: Active set button | font-size | `24px` | same | `i.icon.icon-star-regular` |
| sticker-panel: Active set button | font-weight | `400` | same | `i.icon.icon-star-regular` |
| sticker-panel: Active set button | line-height | `24px` | same | `i.icon.icon-star-regular` |
| sticker-panel: Active set button | opacity | `1` | same | `i.icon.icon-star-regular` |
| sticker-panel: Active set button | transition | `all` | same | `i.icon.icon-star-regular` |
| sticker-panel: Active set button | size | `24x24` | same | `i.icon.icon-star-regular` |
| sticker-panel: Active set button | ancestor-bg | `rgba(112, 117, 121, 0.08) [button.Button.default.translucent 36x36, radius 6px]` | `rgba(170, 170, 170, 0.08) [button.Button.default.translucent 36x36, radius 6px]` | `i.icon.icon-star-regular` |
