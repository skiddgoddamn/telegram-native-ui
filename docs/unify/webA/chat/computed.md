# chat zone: Web A (new floating layout, 1280x900)

Theme: emulateMedia colorScheme switches theme-light/theme-dark class on html (works). Classes are partly hashed; selectors use stable ones.

## Screenshots
- saved-light/dark.png: Saved Messages (own bubbles, green wallpaper vs dark doodle wallpaper, floating glass header, pinned bar, composer pill, right column "Saved dialogs" open, floating chat list left).
- scrolled-light/dark.png: scrolled up in Saved Messages: round scroll-down button (arrow-down) above composer, long own bubbles.
- incoming-light/dark.png: chat with Daniil: incoming white bubble, own bubbles, reply embed, voice message, photo with time pill, Today date pill, User Info right column.
- ../lists/chatlist-light/dark.png: chat list.

## Notes
- Reactions: none present in available chats, not captured.
- Animations on chat open (document.getAnimations): root custom-property transitions 200ms cubic-bezier(0.2,0.8,0.2,1) (theme change); Transition_slide fade-out-backwards-opacity + slide-fade-out-backwards-move 300ms linear; box-shadow 200ms ease-in-out on .MiddleHeader; box-shadow 200ms ease-out on .Composer; ripple-animation 700ms; hide-icon 400ms linear on composer main-button icons; Transition background-color 250ms ease-in-out.

## Computed styles

| element | property | light | dark | selector |
|---|---|---|---|---|
| Middle column bg | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `#MiddleColumn` |
| Middle column bg | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `#MiddleColumn` |
| Middle column bg | font-size | `16px` | same | `#MiddleColumn` |
| Middle column bg | font-weight | `400` | same | `#MiddleColumn` |
| Middle column bg | font-family | `Roboto, -apple-system, BlinkMacSystemFont, "Apple Color Emoji", "Segoe UI", Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica` | same | `#MiddleColumn` |
| Middle column bg | line-height | `24px` | same | `#MiddleColumn` |
| Middle column bg | opacity | `1` | same | `#MiddleColumn` |
| Middle column bg | transition | `opacity 0.3s` | same | `#MiddleColumn` |
| Middle column bg | size | `944x900` | same | `#MiddleColumn` |
| Middle bg layer | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `.MiddleColumn .messages-layout, #MiddleColumn .middle-column-footer` |
| Middle bg layer | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `.MiddleColumn .messages-layout, #MiddleColumn .middle-column-footer` |
| Middle bg layer | font-size | `16px` | same | `.MiddleColumn .messages-layout, #MiddleColumn .middle-column-footer` |
| Middle bg layer | font-weight | `400` | same | `.MiddleColumn .messages-layout, #MiddleColumn .middle-column-footer` |
| Middle bg layer | font-family | `Roboto, -apple-system, BlinkMacSystemFont, "Apple Color Emoji", "Segoe UI", Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica` | same | `.MiddleColumn .messages-layout, #MiddleColumn .middle-column-footer` |
| Middle bg layer | line-height | `24px` | same | `.MiddleColumn .messages-layout, #MiddleColumn .middle-column-footer` |
| Middle bg layer | padding | `0px 16px` | same | `.MiddleColumn .messages-layout, #MiddleColumn .middle-column-footer` |
| Middle bg layer | opacity | `1` | same | `.MiddleColumn .messages-layout, #MiddleColumn .middle-column-footer` |
| Middle bg layer | size | `624x64` | same | `.MiddleColumn .messages-layout, #MiddleColumn .middle-column-footer` |
| Header bar | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `.MiddleHeader` |
| Header bar | border-radius | `32px` | same | `.MiddleHeader` |
| Header bar | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `.MiddleHeader` |
| Header bar | font-size | `16px` | same | `.MiddleHeader` |
| Header bar | font-weight | `400` | same | `.MiddleHeader` |
| Header bar | font-family | `Roboto, -apple-system, BlinkMacSystemFont, "Apple Color Emoji", "Segoe UI", Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica` | same | `.MiddleHeader` |
| Header bar | line-height | `24px` | same | `.MiddleHeader` |
| Header bar | box-shadow | `rgba(0, 0, 0, 0.16) 0px 4px 20px -4px, rgba(0, 0, 0, 0.03) 0px 0px 0px 1px` | `rgba(0, 0, 0, 0.48) 0px 4px 20px -4px` | `.MiddleHeader` |
| Header bar | padding | `4px` | same | `.MiddleHeader` |
| Header bar | opacity | `1` | same | `.MiddleHeader` |
| Header bar | transition | `transform, margin-top 0.45s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.2s ease-in-out` | same | `.MiddleHeader` |
| Header bar | size | `592x48` | same | `.MiddleHeader` |
| Header title | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `.MiddleHeader .ChatInfo .title, .MiddleHeader .fullName` |
| Header title | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `.MiddleHeader .ChatInfo .title, .MiddleHeader .fullName` |
| Header title | font-size | `16px` | same | `.MiddleHeader .ChatInfo .title, .MiddleHeader .fullName` |
| Header title | font-weight | `400` | same | `.MiddleHeader .ChatInfo .title, .MiddleHeader .fullName` |
| Header title | font-family | `Roboto, -apple-system, BlinkMacSystemFont, "Apple Color Emoji", "Segoe UI", Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica` | same | `.MiddleHeader .ChatInfo .title, .MiddleHeader .fullName` |
| Header title | line-height | `24px` | same | `.MiddleHeader .ChatInfo .title, .MiddleHeader .fullName` |
| Header title | opacity | `1` | same | `.MiddleHeader .ChatInfo .title, .MiddleHeader .fullName` |
| Header title | transition | `all` | same | `.MiddleHeader .ChatInfo .title, .MiddleHeader .fullName` |
| Header title | size | `446x24` | same | `.MiddleHeader .ChatInfo .title, .MiddleHeader .fullName` |
| Header subtitle | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `.MiddleHeader .status, .MiddleHeader .ChatInfo .info` |
| Header subtitle | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `.MiddleHeader .status, .MiddleHeader .ChatInfo .info` |
| Header subtitle | font-size | `16px` | same | `.MiddleHeader .status, .MiddleHeader .ChatInfo .info` |
| Header subtitle | font-weight | `400` | same | `.MiddleHeader .status, .MiddleHeader .ChatInfo .info` |
| Header subtitle | font-family | `Roboto, -apple-system, BlinkMacSystemFont, "Apple Color Emoji", "Segoe UI", Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica` | same | `.MiddleHeader .status, .MiddleHeader .ChatInfo .info` |
| Header subtitle | line-height | `24px` | same | `.MiddleHeader .status, .MiddleHeader .ChatInfo .info` |
| Header subtitle | opacity | `1` | same | `.MiddleHeader .status, .MiddleHeader .ChatInfo .info` |
| Header subtitle | transition | `all` | same | `.MiddleHeader .status, .MiddleHeader .ChatInfo .info` |
| Header subtitle | size | `446x24` | same | `.MiddleHeader .status, .MiddleHeader .ChatInfo .info` |
| Header search btn | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `.MiddleHeader .Button` |
| Header search btn | border-radius | `50%` | same | `.MiddleHeader .Button` |
| Header search btn | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `.MiddleHeader .Button` |
| Header search btn | font-size | `16px` | same | `.MiddleHeader .Button` |
| Header search btn | font-weight | `500` | same | `.MiddleHeader .Button` |
| Header search btn | font-family | `Roboto, -apple-system, BlinkMacSystemFont, "Apple Color Emoji", "Segoe UI", Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica` | same | `.MiddleHeader .Button` |
| Header search btn | line-height | `19.2px` | same | `.MiddleHeader .Button` |
| Header search btn | padding | `5px` | same | `.MiddleHeader .Button` |
| Header search btn | opacity | `1` | same | `.MiddleHeader .Button` |
| Header search btn | transition | `background-color 0.2s, color 0.2s, opacity 0.2s` | same | `.MiddleHeader .Button` |
| Header search btn | size | `40x40` | same | `.MiddleHeader .Button` |
| Message own | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `.Message.own .message-content` |
| Message own | background-color | `rgb(225, 255, 199)` | `rgb(118, 106, 200)` | `.Message.own .message-content` |
| Message own | border-radius | `15px 15px 0px` | same | `.Message.own .message-content` |
| Message own | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `.Message.own .message-content` |
| Message own | font-size | `16px` | same | `.Message.own .message-content` |
| Message own | font-weight | `400` | same | `.Message.own .message-content` |
| Message own | font-family | `Roboto, -apple-system, BlinkMacSystemFont, "Apple Color Emoji", "Segoe UI", Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica` | same | `.Message.own .message-content` |
| Message own | line-height | `24px` | same | `.Message.own .message-content` |
| Message own | box-shadow | `rgba(114, 114, 114, 0.25) 0px 1px 2px 0px` | `rgba(16, 16, 16, 0.61) 0px 1px 2px 0px` | `.Message.own .message-content` |
| Message own | padding | `5px 8px 6px` | same | `.Message.own .message-content` |
| Message own | opacity | `1` | same | `.Message.own .message-content` |
| Message own | transition | `all` | same | `.Message.own .message-content` |
| Message own | size | `432x1513` | same | `.Message.own .message-content` |
| Message own text | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `.Message.own .text-content` |
| Message own text | border-radius | `4px` | same | `.Message.own .text-content` |
| Message own text | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `.Message.own .text-content` |
| Message own text | font-size | `16px` | same | `.Message.own .text-content` |
| Message own text | font-weight | `400` | same | `.Message.own .text-content` |
| Message own text | font-family | `Roboto, -apple-system, BlinkMacSystemFont, "Apple Color Emoji", "Segoe UI", Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica` | same | `.Message.own .text-content` |
| Message own text | line-height | `21px` | same | `.Message.own .text-content` |
| Message own text | opacity | `1` | same | `.Message.own .text-content` |
| Message own text | transition | `all` | same | `.Message.own .text-content` |
| Message own text | size | `416x1069` | same | `.Message.own .text-content` |
| Message meta (time) | color | `rgba(63, 140, 0, 0.8)` | `rgba(255, 255, 255, 0.65)` | `.Message.own .MessageMeta` |
| Message meta (time) | border-radius | `10px` | same | `.Message.own .MessageMeta` |
| Message meta (time) | border | `0px none rgba(63, 140, 0, 0.8)` | `0px none rgba(255, 255, 255, 0.65)` | `.Message.own .MessageMeta` |
| Message meta (time) | font-size | `16px` | same | `.Message.own .MessageMeta` |
| Message meta (time) | font-weight | `400` | same | `.Message.own .MessageMeta` |
| Message meta (time) | font-family | `Roboto, -apple-system, BlinkMacSystemFont, "Apple Color Emoji", "Segoe UI", Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica` | same | `.Message.own .MessageMeta` |
| Message meta (time) | line-height | `21.6px` | same | `.Message.own .MessageMeta` |
| Message meta (time) | padding | `0px 4px` | same | `.Message.own .MessageMeta` |
| Message meta (time) | opacity | `1` | same | `.Message.own .MessageMeta` |
| Message meta (time) | transition | `all` | same | `.Message.own .MessageMeta` |
| Message meta (time) | size | `94x20` | same | `.Message.own .MessageMeta` |
| Message ticks | color | `rgb(63, 140, 0)` | `rgb(255, 255, 255)` | `.Message.own .MessageOutgoingStatus, .Message.own .icon-message-succeeded, .Message.own .icon-message-read` |
| Message ticks | border-radius | `10px` | same | `.Message.own .MessageOutgoingStatus, .Message.own .icon-message-succeeded, .Message.own .icon-message-read` |
| Message ticks | border | `0px none rgb(63, 140, 0)` | `0px none rgb(255, 255, 255)` | `.Message.own .MessageOutgoingStatus, .Message.own .icon-message-succeeded, .Message.own .icon-message-read` |
| Message ticks | font-size | `19px` | same | `.Message.own .MessageOutgoingStatus, .Message.own .icon-message-succeeded, .Message.own .icon-message-read` |
| Message ticks | font-weight | `400` | same | `.Message.own .MessageOutgoingStatus, .Message.own .icon-message-succeeded, .Message.own .icon-message-read` |
| Message ticks | font-family | `Roboto, -apple-system, BlinkMacSystemFont, "Apple Color Emoji", "Segoe UI", Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica` | same | `.Message.own .MessageOutgoingStatus, .Message.own .icon-message-succeeded, .Message.own .icon-message-read` |
| Message ticks | line-height | `19px` | same | `.Message.own .MessageOutgoingStatus, .Message.own .icon-message-succeeded, .Message.own .icon-message-read` |
| Message ticks | opacity | `1` | same | `.Message.own .MessageOutgoingStatus, .Message.own .icon-message-succeeded, .Message.own .icon-message-read` |
| Message ticks | transition | `all` | same | `.Message.own .MessageOutgoingStatus, .Message.own .icon-message-succeeded, .Message.own .icon-message-read` |
| Message ticks | size | `19x19` | same | `.Message.own .MessageOutgoingStatus, .Message.own .icon-message-succeeded, .Message.own .icon-message-read` |
| Date sticky pill | color | `rgb(255, 255, 255)` | same | `.sticky-date span, .sticky-date .is-sticky` |
| Date sticky pill | background-color | `rgba(106, 161, 90, 0.85)` | `rgba(39, 39, 39, 0.85)` | `.sticky-date span, .sticky-date .is-sticky` |
| Date sticky pill | border-radius | `15px` | same | `.sticky-date span, .sticky-date .is-sticky` |
| Date sticky pill | border | `0px none rgb(255, 255, 255)` | same | `.sticky-date span, .sticky-date .is-sticky` |
| Date sticky pill | font-size | `15px` | same | `.sticky-date span, .sticky-date .is-sticky` |
| Date sticky pill | font-weight | `500` | same | `.sticky-date span, .sticky-date .is-sticky` |
| Date sticky pill | font-family | `Roboto, -apple-system, BlinkMacSystemFont, "Apple Color Emoji", "Segoe UI", Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica` | same | `.sticky-date span, .sticky-date .is-sticky` |
| Date sticky pill | line-height | `18.75px` | same | `.sticky-date span, .sticky-date .is-sticky` |
| Date sticky pill | padding | `3px 8px` | same | `.sticky-date span, .sticky-date .is-sticky` |
| Date sticky pill | opacity | `1` | same | `.sticky-date span, .sticky-date .is-sticky` |
| Date sticky pill | transition | `all` | same | `.sticky-date span, .sticky-date .is-sticky` |
| Date sticky pill | size | `57x25` | same | `.sticky-date span, .sticky-date .is-sticky` |
| Service message pill | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `.ActionMessage .action-message-content, .ActionMessage` |
| Service message pill | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `.ActionMessage .action-message-content, .ActionMessage` |
| Service message pill | font-size | `15px` | same | `.ActionMessage .action-message-content, .ActionMessage` |
| Service message pill | font-weight | `400` | same | `.ActionMessage .action-message-content, .ActionMessage` |
| Service message pill | font-family | `Roboto, -apple-system, BlinkMacSystemFont, "Apple Color Emoji", "Segoe UI", Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica` | same | `.ActionMessage .action-message-content, .ActionMessage` |
| Service message pill | line-height | `18.75px` | same | `.ActionMessage .action-message-content, .ActionMessage` |
| Service message pill | padding | `2px 0px` | same | `.ActionMessage .action-message-content, .ActionMessage` |
| Service message pill | opacity | `1` | same | `.ActionMessage .action-message-content, .ActionMessage` |
| Service message pill | transition | `opacity 0.2s, transform 0.2s` | same | `.ActionMessage .action-message-content, .ActionMessage` |
| Service message pill | size | `580x333` | same | `.ActionMessage .action-message-content, .ActionMessage` |
| Composer row | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `.Composer .composer-wrapper, .composer-wrapper` |
| Composer row | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `.Composer .composer-wrapper, .composer-wrapper` |
| Composer row | font-size | `16px` | same | `.Composer .composer-wrapper, .composer-wrapper` |
| Composer row | font-weight | `400` | same | `.Composer .composer-wrapper, .composer-wrapper` |
| Composer row | font-family | `Roboto, -apple-system, BlinkMacSystemFont, "Apple Color Emoji", "Segoe UI", Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica` | same | `.Composer .composer-wrapper, .composer-wrapper` |
| Composer row | line-height | `24px` | same | `.Composer .composer-wrapper, .composer-wrapper` |
| Composer row | opacity | `1` | same | `.Composer .composer-wrapper, .composer-wrapper` |
| Composer row | size | `532x40` | same | `.Composer .composer-wrapper, .composer-wrapper` |
| Composer input pill | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `.Composer .message-input-wrapper, .message-input-wrapper` |
| Composer input pill | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `.Composer .message-input-wrapper, .message-input-wrapper` |
| Composer input pill | font-size | `16px` | same | `.Composer .message-input-wrapper, .message-input-wrapper` |
| Composer input pill | font-weight | `400` | same | `.Composer .message-input-wrapper, .message-input-wrapper` |
| Composer input pill | font-family | `Roboto, -apple-system, BlinkMacSystemFont, "Apple Color Emoji", "Segoe UI", Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica` | same | `.Composer .message-input-wrapper, .message-input-wrapper` |
| Composer input pill | line-height | `24px` | same | `.Composer .message-input-wrapper, .message-input-wrapper` |
| Composer input pill | opacity | `1` | same | `.Composer .message-input-wrapper, .message-input-wrapper` |
| Composer input pill | transition | `opacity 0.2s ease-out` | same | `.Composer .message-input-wrapper, .message-input-wrapper` |
| Composer input pill | size | `532x40` | same | `.Composer .message-input-wrapper, .message-input-wrapper` |
| Composer placeholder | color | `rgb(162, 172, 180)` | same | `.Composer .placeholder-text` |
| Composer placeholder | border | `0px none rgb(162, 172, 180)` | same | `.Composer .placeholder-text` |
| Composer placeholder | font-size | `16px` | same | `.Composer .placeholder-text` |
| Composer placeholder | font-weight | `400` | same | `.Composer .placeholder-text` |
| Composer placeholder | font-family | `Roboto, -apple-system, BlinkMacSystemFont, "Apple Color Emoji", "Segoe UI", Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica` | same | `.Composer .placeholder-text` |
| Composer placeholder | line-height | `21px` | same | `.Composer .placeholder-text` |
| Composer placeholder | opacity | `1` | same | `.Composer .placeholder-text` |
| Composer placeholder | transition | `opacity 0.2s ease-out, transform 0.2s ease-out` | same | `.Composer .placeholder-text` |
| Composer placeholder | size | `65x21` | same | `.Composer .placeholder-text` |
| Send/mic button | color | `rgb(255, 255, 255)` | same | `.Composer .Button.send, .Composer .Button.main-button` |
| Send/mic button | background-color | `rgb(51, 144, 236)` | `rgb(135, 116, 225)` | `.Composer .Button.send, .Composer .Button.main-button` |
| Send/mic button | border-radius | `20px` | same | `.Composer .Button.send, .Composer .Button.main-button` |
| Send/mic button | border | `0px none rgb(255, 255, 255)` | same | `.Composer .Button.send, .Composer .Button.main-button` |
| Send/mic button | font-size | `16px` | same | `.Composer .Button.send, .Composer .Button.main-button` |
| Send/mic button | font-weight | `500` | same | `.Composer .Button.send, .Composer .Button.main-button` |
| Send/mic button | font-family | `Roboto, -apple-system, BlinkMacSystemFont, "Apple Color Emoji", "Segoe UI", Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica` | same | `.Composer .Button.send, .Composer .Button.main-button` |
| Send/mic button | line-height | `19.2px` | same | `.Composer .Button.send, .Composer .Button.main-button` |
| Send/mic button | box-shadow | `color(srgb 1 1 1 / 0.25098) 0px 1px 0px 0px inset` | same | `.Composer .Button.send, .Composer .Button.main-button` |
| Send/mic button | padding | `8px` | same | `.Composer .Button.send, .Composer .Button.main-button` |
| Send/mic button | opacity | `1` | same | `.Composer .Button.send, .Composer .Button.main-button` |
| Send/mic button | transition | `border-radius 0.15s, opacity 0.2s ease-out, filter 0.2s ease-out, transform 0.2s ease-out, background-color 0.15s, color 0.15s, width 0.25s ` | same | `.Composer .Button.send, .Composer .Button.main-button` |
| Send/mic button | size | `40x40` | same | `.Composer .Button.send, .Composer .Button.main-button` |
| Attach button | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `.Composer .attach-file, .Composer .AttachMenu button` |
| Attach button | border-radius | `50%` | same | `.Composer .attach-file, .Composer .AttachMenu button` |
| Attach button | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `.Composer .attach-file, .Composer .AttachMenu button` |
| Attach button | font-size | `16px` | same | `.Composer .attach-file, .Composer .AttachMenu button` |
| Attach button | font-weight | `500` | same | `.Composer .attach-file, .Composer .AttachMenu button` |
| Attach button | font-family | `Roboto, -apple-system, BlinkMacSystemFont, "Apple Color Emoji", "Segoe UI", Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica` | same | `.Composer .attach-file, .Composer .AttachMenu button` |
| Attach button | line-height | `19.2px` | same | `.Composer .attach-file, .Composer .AttachMenu button` |
| Attach button | opacity | `1` | same | `.Composer .attach-file, .Composer .AttachMenu button` |
| Attach button | transition | `background-color 0.2s, color 0.2s, opacity 0.2s` | same | `.Composer .attach-file, .Composer .AttachMenu button` |
| Attach button | size | `40x40` | same | `.Composer .attach-file, .Composer .AttachMenu button` |
| Chat list active | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `.Chat.selected .ChatInfo, .ListItem.selected` |
| Chat list active | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `.Chat.selected .ChatInfo, .ListItem.selected` |
| Chat list active | font-size | `16px` | same | `.Chat.selected .ChatInfo, .ListItem.selected` |
| Chat list active | font-weight | `400` | same | `.Chat.selected .ChatInfo, .ListItem.selected` |
| Chat list active | font-family | `Roboto, -apple-system, BlinkMacSystemFont, "Apple Color Emoji", "Segoe UI", Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica` | same | `.Chat.selected .ChatInfo, .ListItem.selected` |
| Chat list active | line-height | `24px` | same | `.Chat.selected .ChatInfo, .ListItem.selected` |
| Chat list active | opacity | `1` | same | `.Chat.selected .ChatInfo, .ListItem.selected` |
| Chat list active | transition | `all` | same | `.Chat.selected .ChatInfo, .ListItem.selected` |
| Chat list active | size | `302x72` | same | `.Chat.selected .ChatInfo, .ListItem.selected` |
| Sticky date pill | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `.sticky-date` |
| Sticky date pill | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `.sticky-date` |
| Sticky date pill | font-size | `15px` | same | `.sticky-date` |
| Sticky date pill | font-weight | `500` | same | `.sticky-date` |
| Sticky date pill | font-family | `Roboto, -apple-system, BlinkMacSystemFont, "Apple Color Emoji", "Segoe UI", Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica` | same | `.sticky-date` |
| Sticky date pill | line-height | `18.75px` | same | `.sticky-date` |
| Sticky date pill | opacity | `1` | same | `.sticky-date` |
| Sticky date pill | transition | `opacity 0.3s` | same | `.sticky-date` |
| Sticky date pill | size | `580x25` | same | `.sticky-date` |
| Sticky date span | color | `rgb(255, 255, 255)` | same | `.sticky-date span` |
| Sticky date span | background-color | `rgba(106, 161, 90, 0.85)` | `rgba(39, 39, 39, 0.85)` | `.sticky-date span` |
| Sticky date span | border-radius | `15px` | same | `.sticky-date span` |
| Sticky date span | border | `0px none rgb(255, 255, 255)` | same | `.sticky-date span` |
| Sticky date span | font-size | `15px` | same | `.sticky-date span` |
| Sticky date span | font-weight | `500` | same | `.sticky-date span` |
| Sticky date span | font-family | `Roboto, -apple-system, BlinkMacSystemFont, "Apple Color Emoji", "Segoe UI", Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica` | same | `.sticky-date span` |
| Sticky date span | line-height | `18.75px` | same | `.sticky-date span` |
| Sticky date span | padding | `3px 8px` | same | `.sticky-date span` |
| Sticky date span | opacity | `1` | same | `.sticky-date span` |
| Sticky date span | transition | `all` | same | `.sticky-date span` |
| Sticky date span | size | `97x25` | same | `.sticky-date span` |
| Scroll-down btn | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `button.round:has(.icon-arrow-down)` |
| Scroll-down btn | background-color | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | `button.round:has(.icon-arrow-down)` |
| Scroll-down btn | backdrop-filter | `blur(20px) saturate(1.8)` | same | `button.round:has(.icon-arrow-down)` |
| Scroll-down btn | border-radius | `50%` | same | `button.round:has(.icon-arrow-down)` |
| Scroll-down btn | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `button.round:has(.icon-arrow-down)` |
| Scroll-down btn | font-size | `16px` | same | `button.round:has(.icon-arrow-down)` |
| Scroll-down btn | font-weight | `500` | same | `button.round:has(.icon-arrow-down)` |
| Scroll-down btn | font-family | `Roboto, -apple-system, BlinkMacSystemFont, "Apple Color Emoji", "Segoe UI", Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica` | same | `button.round:has(.icon-arrow-down)` |
| Scroll-down btn | line-height | `19.2px` | same | `button.round:has(.icon-arrow-down)` |
| Scroll-down btn | box-shadow | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.595686) 0px 10px` | `color(srgb 1 1 1 / 0.101961) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.0509804) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.0713725) 0px ` | `button.round:has(.icon-arrow-down)` |
| Scroll-down btn | padding | `8px` | same | `button.round:has(.icon-arrow-down)` |
| Scroll-down btn | opacity | `1` | same | `button.round:has(.icon-arrow-down)` |
| Scroll-down btn | transition | `background-color 0.2s, color 0.2s, opacity 0.2s` | same | `button.round:has(.icon-arrow-down)` |
| Scroll-down btn | size | `48x48` | same | `button.round:has(.icon-arrow-down)` |
| Sticky date text | color | `rgb(255, 255, 255)` | same | `.sticky-date-text` |
| Sticky date text | background-color | `rgba(106, 161, 90, 0.85)` | `rgba(39, 39, 39, 0.85)` | `.sticky-date-text` |
| Sticky date text | border-radius | `15px` | same | `.sticky-date-text` |
| Sticky date text | border | `0px none rgb(255, 255, 255)` | same | `.sticky-date-text` |
| Sticky date text | font-size | `15px` | same | `.sticky-date-text` |
| Sticky date text | font-weight | `500` | same | `.sticky-date-text` |
| Sticky date text | font-family | `Roboto, -apple-system, BlinkMacSystemFont, "Apple Color Emoji", "Segoe UI", Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica` | same | `.sticky-date-text` |
| Sticky date text | line-height | `18.75px` | same | `.sticky-date-text` |
| Sticky date text | padding | `3px 8px` | same | `.sticky-date-text` |
| Sticky date text | opacity | `1` | same | `.sticky-date-text` |
| Sticky date text | transition | `all` | same | `.sticky-date-text` |
| Sticky date text | size | `97x25` | same | `.sticky-date-text` |
| Pinned bar | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `[class*=HeaderPinnedMessageWrapper]` |
| Pinned bar | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `[class*=HeaderPinnedMessageWrapper]` |
| Pinned bar | font-size | `16px` | same | `[class*=HeaderPinnedMessageWrapper]` |
| Pinned bar | font-weight | `400` | same | `[class*=HeaderPinnedMessageWrapper]` |
| Pinned bar | font-family | `Roboto, -apple-system, BlinkMacSystemFont, "Apple Color Emoji", "Segoe UI", Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica` | same | `[class*=HeaderPinnedMessageWrapper]` |
| Pinned bar | line-height | `24px` | same | `[class*=HeaderPinnedMessageWrapper]` |
| Pinned bar | padding | `4px` | same | `[class*=HeaderPinnedMessageWrapper]` |
| Pinned bar | opacity | `1` | same | `[class*=HeaderPinnedMessageWrapper]` |
| Pinned bar | size | `592x48` | same | `[class*=HeaderPinnedMessageWrapper]` |
| Message other | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `.Message:not(.own) .message-content` |
| Message other | border-radius | `15px 15px 15px 6px` | same | `.Message:not(.own) .message-content` |
| Message other | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `.Message:not(.own) .message-content` |
| Message other | font-size | `16px` | same | `.Message:not(.own) .message-content` |
| Message other | font-weight | `400` | same | `.Message:not(.own) .message-content` |
| Message other | font-family | `Roboto, -apple-system, BlinkMacSystemFont, "Apple Color Emoji", "Segoe UI", Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica` | same | `.Message:not(.own) .message-content` |
| Message other | line-height | `19.2px` | same | `.Message:not(.own) .message-content` |
| Message other | opacity | `1` | same | `.Message:not(.own) .message-content` |
| Message other | transition | `all` | same | `.Message:not(.own) .message-content` |
| Message other | size | `208x208` | same | `.Message:not(.own) .message-content` |
| Message other text | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `.Message:not(.own) .text-content` |
| Message other text | border-radius | `4px` | same | `.Message:not(.own) .text-content` |
| Message other text | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `.Message:not(.own) .text-content` |
| Message other text | font-size | `16px` | same | `.Message:not(.own) .text-content` |
| Message other text | font-weight | `400` | same | `.Message:not(.own) .text-content` |
| Message other text | font-family | `Roboto, -apple-system, BlinkMacSystemFont, "Apple Color Emoji", "Segoe UI", Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica` | same | `.Message:not(.own) .text-content` |
| Message other text | line-height | `21px` | same | `.Message:not(.own) .text-content` |
| Message other text | opacity | `1` | same | `.Message:not(.own) .text-content` |
| Message other text | transition | `all` | same | `.Message:not(.own) .text-content` |
| Message other text | size | `354x21` | same | `.Message:not(.own) .text-content` |
| Message other meta | color | `rgb(255, 255, 255)` | same | `.Message:not(.own) .MessageMeta` |
| Message other meta | background-color | `rgba(127, 167, 123, 0.85)` | `rgba(34, 34, 34, 0.85)` | `.Message:not(.own) .MessageMeta` |
| Message other meta | border-radius | `10px` | same | `.Message:not(.own) .MessageMeta` |
| Message other meta | border | `0px none rgb(255, 255, 255)` | same | `.Message:not(.own) .MessageMeta` |
| Message other meta | font-size | `16px` | same | `.Message:not(.own) .MessageMeta` |
| Message other meta | font-weight | `400` | same | `.Message:not(.own) .MessageMeta` |
| Message other meta | font-family | `Roboto, -apple-system, BlinkMacSystemFont, "Apple Color Emoji", "Segoe UI", Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica` | same | `.Message:not(.own) .MessageMeta` |
| Message other meta | line-height | `16px` | same | `.Message:not(.own) .MessageMeta` |
| Message other meta | padding | `0px 5px 0px 6px` | same | `.Message:not(.own) .MessageMeta` |
| Message other meta | opacity | `1` | same | `.Message:not(.own) .MessageMeta` |
| Message other meta | transition | `all` | same | `.Message:not(.own) .MessageMeta` |
| Message other meta | size | `45x18` | same | `.Message:not(.own) .MessageMeta` |
| Message own (Daniil) | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `.Message.own .message-content` |
| Message own (Daniil) | border-radius | `15px 15px 0px` | same | `.Message.own .message-content` |
| Message own (Daniil) | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `.Message.own .message-content` |
| Message own (Daniil) | font-size | `16px` | same | `.Message.own .message-content` |
| Message own (Daniil) | font-weight | `400` | same | `.Message.own .message-content` |
| Message own (Daniil) | font-family | `Roboto, -apple-system, BlinkMacSystemFont, "Apple Color Emoji", "Segoe UI", Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica` | same | `.Message.own .message-content` |
| Message own (Daniil) | line-height | `24px` | same | `.Message.own .message-content` |
| Message own (Daniil) | padding | `5px 8px 6px` | same | `.Message.own .message-content` |
| Message own (Daniil) | opacity | `1` | same | `.Message.own .message-content` |
| Message own (Daniil) | transition | `all` | same | `.Message.own .message-content` |
| Message own (Daniil) | size | `93x32` | same | `.Message.own .message-content` |
