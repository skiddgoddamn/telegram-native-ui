# glass zone: Web A elements with backdrop-filter or semi-transparent background

Method: scan of all visible elements >1500px2 in viewport (1280x900) with backdrop-filter or background alpha between 0.02 and 0.97, per state, light and dark (emulateMedia). Deduplicated by selector+bg; n = count of identical elements. Columns: selector, backdrop-filter, background (light | dark), radius, size@x,y, box-shadow (light).

## Screenshots (glass/*.png, -light and -dark)
- chat-panels: base state: floating left column, chat header, pinned bar, composer, right User Info column over wallpaper.
- burger: main menu open (glass bubble over chat list).
- msg-context: message context menu + reaction pill.
- attach: attach menu bubble above composer.
- confirm-modal: Delete confirm dialog over dimmed backdrop.
- settings: Settings panel in left column (header bar translucent over scrolling content, sticky).
- money-sticky: Money modal scrolled: sticky title/tabs bar over translucent content, modal over chat.
- gift-picker: Gift Premium or Stars recipient picker (translucent surface, blurred wallpaper behind).
- premium: Premium modal (translucent surface with blur).

## chat-panels

| selector | backdrop-filter | bg light | bg dark | radius | size | shadow (light) |
|---|---|---|---|---|---|---|
| `div.SearchInput` | `none` | `rgba(112, 117, 121, 0.12)` | `rgba(170, 170, 170, 0.12)` | 22px | 196x44@79,26 | `none` |
| `div.TabList._10Yv3Mna` | `blur(20px) saturate(1.8)` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 24px | 304x48@24,84 | `rgba(0, 0, 0, 0.08) 0px 10px 20px -10px` |
| `button.Button.default.primary` | `blur(20px) saturate(1.8)` | `color(srgb 0.2 0.564706 0.92549 / 0.8)` | `color(srgb 0.529412 0.454902 0.882353 / 0.8)` | 50% | 48x48@272,900 | `color(srgb 1 1 1 / 0.25098) 0px 1px 0px 0px inset, rgba(0, 0, 0, 0.16) 0px 4px 20px -4px, rgba(0, 0, 0, 0.03) 0px 0px 0px 1px` |
| `div.MiddleHeaderPanesIsland._7zgs9ckg.opacity-transition` | `blur(20px) saturate(1.8)` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 24px | 592x48@512,72 | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.595686) 0px 10px 12px -10px inset, c` |
| `div.peer-color-count-1.EmbeddedMessage.no-selection` | `none` | `rgba(85, 135, 0, 0.12)` | `rgba(255, 255, 255, 0.12)` | 6px | 464x42@621,339 | `none` |
| `button.Button.default.secondary` x4 | `blur(20px) saturate(1.8)` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 50% | 48x48@1056,796 | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.595686) 0px 10px 12px -10px inset, c` |
| `div.MessageSelectToolbar-inner` | `blur(20px) saturate(1.8)` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 24px | 592x32@512,852 | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.595686) 0px 10px 12px -10px inset, c` |
| `div.` | `none` | `rgba(0, 0, 0, 0.5)` | `rgba(0, 0, 0, 0.5)` | 0px | 1280x900@0,0 | `none` |

## burger

| selector | backdrop-filter | bg light | bg dark | radius | size | shadow (light) |
|---|---|---|---|---|---|---|
| `div.bubble.menu-container.custom-scroll` | `blur(20px) saturate(1.8)` | `rgba(255, 255, 255, 0.733)` | `rgba(33, 33, 33, 0.867)` | 27.44px | 216x330@45,76 | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.595686) 0px 10px 12px -10px inset, c` |
| `button.Button.active.smaller` | `none` | `rgba(112, 117, 121, 0.08)` | `rgba(170, 170, 170, 0.08)` | 50% | 40x40@29,28 | `none` |
| `div.SearchInput` | `none` | `rgba(112, 117, 121, 0.12)` | `rgba(170, 170, 170, 0.12)` | 22px | 196x44@79,26 | `none` |
| `div.TabList._10Yv3Mna` | `blur(20px) saturate(1.8)` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 24px | 304x48@24,84 | `rgba(0, 0, 0, 0.08) 0px 10px 20px -10px` |
| `button.Button.default.primary` | `blur(20px) saturate(1.8)` | `color(srgb 0.2 0.564706 0.92549 / 0.8)` | `color(srgb 0.529412 0.454902 0.882353 / 0.8)` | 50% | 48x48@272,900 | `color(srgb 1 1 1 / 0.25098) 0px 1px 0px 0px inset, rgba(0, 0, 0, 0.16) 0px 4px 20px -4px, rgba(0, 0, 0, 0.03) 0px 0px 0px 1px` |
| `div.MiddleHeaderPanesIsland._7zgs9ckg.opacity-transition` | `blur(20px) saturate(1.8)` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 24px | 592x48@512,72 | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.595686) 0px 10px 12px -10px inset, c` |
| `div.peer-color-count-1.EmbeddedMessage.no-selection` | `none` | `rgba(85, 135, 0, 0.12)` | `rgba(255, 255, 255, 0.12)` | 6px | 464x42@621,339 | `none` |
| `button.Button.default.secondary` x4 | `blur(20px) saturate(1.8)` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 50% | 48x48@1056,796 | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.595686) 0px 10px 12px -10px inset, c` |
| `div.MessageSelectToolbar-inner` | `blur(20px) saturate(1.8)` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 24px | 592x32@512,852 | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.595686) 0px 10px 12px -10px inset, c` |
| `div.` | `none` | `rgba(0, 0, 0, 0.5)` | `rgba(0, 0, 0, 0.5)` | 0px | 1280x900@0,0 | `none` |

## msg-context

| selector | backdrop-filter | bg light | bg dark | radius | size | shadow (light) |
|---|---|---|---|---|---|---|
| `div.ReactionSelector__items-wrapper` | `blur(20px) saturate(1.8)` | `rgba(255, 255, 255, 0.733)` | `rgba(33, 33, 33, 0.867)` | 20px | 298x40@478,540 | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.595686) 0px 10px 12px -10px inset, c` |
| `div.MessageContextMenu_items.scrollable-content.custom-scroll` | `blur(20px) saturate(1.8)` | `rgba(255, 255, 255, 0.733)` | `rgba(33, 33, 33, 0.867)` | 27.44px | 172x210@560,588 | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.595686) 0px 10px 12px -10px inset, c` |
| `div.SearchInput` | `none` | `rgba(112, 117, 121, 0.12)` | `rgba(170, 170, 170, 0.12)` | 22px | 196x44@79,26 | `none` |
| `div.TabList._10Yv3Mna` | `blur(20px) saturate(1.8)` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 24px | 304x48@24,84 | `rgba(0, 0, 0, 0.08) 0px 10px 20px -10px` |
| `button.Button.default.primary` | `blur(20px) saturate(1.8)` | `color(srgb 0.2 0.564706 0.92549 / 0.8)` | `color(srgb 0.529412 0.454902 0.882353 / 0.8)` | 50% | 48x48@272,900 | `color(srgb 1 1 1 / 0.25098) 0px 1px 0px 0px inset, rgba(0, 0, 0, 0.16) 0px 4px 20px -4px, rgba(0, 0, 0, 0.03) 0px 0px 0px 1px` |
| `div.MiddleHeaderPanesIsland._7zgs9ckg.opacity-transition` | `blur(20px) saturate(1.8)` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 24px | 592x48@512,72 | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.595686) 0px 10px 12px -10px inset, c` |
| `div.peer-color-count-1.EmbeddedMessage.no-selection` | `none` | `rgba(85, 135, 0, 0.12)` | `rgba(255, 255, 255, 0.12)` | 6px | 464x42@621,339 | `none` |
| `button.Button.default.secondary` x4 | `blur(20px) saturate(1.8)` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 50% | 48x48@1056,796 | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.595686) 0px 10px 12px -10px inset, c` |
| `div.MessageSelectToolbar-inner` | `blur(20px) saturate(1.8)` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 24px | 592x32@512,852 | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.595686) 0px 10px 12px -10px inset, c` |
| `div.` | `none` | `rgba(0, 0, 0, 0.5)` | `rgba(0, 0, 0, 0.5)` | 0px | 1280x900@0,0 | `none` |

## attach

| selector | backdrop-filter | bg light | bg dark | radius | size | shadow (light) |
|---|---|---|---|---|---|---|
| `div.SearchInput` | `none` | `rgba(112, 117, 121, 0.12)` | `rgba(170, 170, 170, 0.12)` | 22px | 196x44@79,26 | `none` |
| `div.TabList._10Yv3Mna` | `blur(20px) saturate(1.8)` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 24px | 304x48@24,84 | `rgba(0, 0, 0, 0.08) 0px 10px 20px -10px` |
| `button.Button.default.primary` | `blur(20px) saturate(1.8)` | `color(srgb 0.2 0.564706 0.92549 / 0.8)` | `color(srgb 0.529412 0.454902 0.882353 / 0.8)` | 50% | 48x48@272,900 | `color(srgb 1 1 1 / 0.25098) 0px 1px 0px 0px inset, rgba(0, 0, 0, 0.16) 0px 4px 20px -4px, rgba(0, 0, 0, 0.03) 0px 0px 0px 1px` |
| `div.MiddleHeaderPanesIsland._7zgs9ckg.opacity-transition` | `blur(20px) saturate(1.8)` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 24px | 592x48@512,72 | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.595686) 0px 10px 12px -10px inset, c` |
| `div.peer-color-count-1.EmbeddedMessage.no-selection` | `none` | `rgba(85, 135, 0, 0.12)` | `rgba(255, 255, 255, 0.12)` | 6px | 464x42@621,339 | `none` |
| `button.Button.default.secondary` x4 | `blur(20px) saturate(1.8)` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 50% | 48x48@1056,796 | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.595686) 0px 10px 12px -10px inset, c` |
| `div.bubble.menu-container.custom-scroll` | `blur(20px) saturate(1.8)` | `rgba(255, 255, 255, 0.733)` | `rgba(33, 33, 33, 0.867)` | 27.44px | 216x248@516,576 | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.595686) 0px 10px 12px -10px inset, c` |
| `div.MessageSelectToolbar-inner` | `blur(20px) saturate(1.8)` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 24px | 592x32@512,852 | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.595686) 0px 10px 12px -10px inset, c` |
| `div.` | `none` | `rgba(0, 0, 0, 0.5)` | `rgba(0, 0, 0, 0.5)` | 0px | 1280x900@0,0 | `none` |

## confirm-modal

| selector | backdrop-filter | bg light | bg dark | radius | size | shadow (light) |
|---|---|---|---|---|---|---|
| `div.modal-backdrop` | `none` | `rgba(0, 0, 0, 0.25)` | `rgba(0, 0, 0, 0.25)` | 0px | 1280x900@0,0 | `none` |
| `button.Button.confirm-dialog-button.default` | `none` | `rgba(47, 132, 217, 0.08)` | `rgba(124, 107, 207, 0.08)` | 28px | 77x35@631,513 | `none` |
| `div.SearchInput` | `none` | `rgba(112, 117, 121, 0.12)` | `rgba(170, 170, 170, 0.12)` | 22px | 196x44@79,26 | `none` |
| `div.TabList._10Yv3Mna` | `blur(20px) saturate(1.8)` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 24px | 304x48@24,84 | `rgba(0, 0, 0, 0.08) 0px 10px 20px -10px` |
| `button.Button.default.primary` | `blur(20px) saturate(1.8)` | `color(srgb 0.2 0.564706 0.92549 / 0.8)` | `color(srgb 0.529412 0.454902 0.882353 / 0.8)` | 50% | 48x48@272,900 | `color(srgb 1 1 1 / 0.25098) 0px 1px 0px 0px inset, rgba(0, 0, 0, 0.16) 0px 4px 20px -4px, rgba(0, 0, 0, 0.03) 0px 0px 0px 1px` |
| `div.MiddleHeaderPanesIsland._7zgs9ckg.opacity-transition` | `blur(20px) saturate(1.8)` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 24px | 592x48@512,72 | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.595686) 0px 10px 12px -10px inset, c` |
| `div.peer-color-count-1.EmbeddedMessage.no-selection` | `none` | `rgba(85, 135, 0, 0.12)` | `rgba(255, 255, 255, 0.12)` | 6px | 464x42@442,339 | `none` |
| `button.Button.default.secondary` x4 | `blur(20px) saturate(1.8)` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 50% | 48x48@1056,796 | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.595686) 0px 10px 12px -10px inset, c` |
| `div.MessageSelectToolbar-inner` | `blur(20px) saturate(1.8)` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 24px | 592x32@512,852 | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.595686) 0px 10px 12px -10px inset, c` |
| `div.` | `none` | `rgba(0, 0, 0, 0.5)` | `rgba(0, 0, 0, 0.5)` | 0px | 1280x900@0,0 | `none` |

## settings

| selector | backdrop-filter | bg light | bg dark | radius | size | shadow (light) |
|---|---|---|---|---|---|---|
| `div.left-header` | `none` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 0px | 320x64@16,16 | `none` |
| `div._6V0xlP7H` | `blur(10px)` | `color(srgb 0.774902 0.479608 0.0686275)` | `color(srgb 0.774902 0.479608 0.0686275)` | 0px | 310x24@16,368 | `none` |
| `div.` x3 | `none` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 41.168px | 288x82@32,431 | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, rgba(0, 0, 0, 0.05) 0px 1px 4px 0px` |
| `div.MiddleHeaderPanesIsland._7zgs9ckg.opacity-transition` | `blur(20px) saturate(1.8)` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 24px | 592x48@512,72 | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.595686) 0px 10px 12px -10px inset, c` |
| `div.peer-color-count-1.EmbeddedMessage.no-selection` | `none` | `rgba(85, 135, 0, 0.12)` | `rgba(255, 255, 255, 0.12)` | 6px | 464x42@442,339 | `none` |
| `button.Button.default.secondary` x4 | `blur(20px) saturate(1.8)` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 50% | 48x48@1056,796 | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.595686) 0px 10px 12px -10px inset, c` |
| `div.MessageSelectToolbar-inner` | `blur(20px) saturate(1.8)` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 24px | 592x32@512,852 | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.595686) 0px 10px 12px -10px inset, c` |
| `div.` | `none` | `rgba(0, 0, 0, 0.5)` | `rgba(0, 0, 0, 0.5)` | 0px | 1280x900@0,0 | `none` |

## money-sticky

| selector | backdrop-filter | bg light | bg dark | radius | size | shadow (light) |
|---|---|---|---|---|---|---|
| `div.WalletHistoryItem` | `none` | `rgba(112, 117, 121, 0.08)` | `rgba(170, 170, 170, 0.08)` | 27.44px | 372x120@454,521 | `none` |
| `div.left-header` | `none` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 0px | 320x64@16,16 | `none` |
| `div._6V0xlP7H` | `blur(10px)` | `color(srgb 0.774902 0.479608 0.0686275)` | `color(srgb 0.774902 0.479608 0.0686275)` | 0px | 310x24@16,345 | `none` |
| `div.` x3 | `none` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 41.168px | 288x82@32,408 | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, rgba(0, 0, 0, 0.05) 0px 1px 4px 0px` |
| `div.MiddleHeaderPanesIsland._7zgs9ckg.opacity-transition` | `blur(20px) saturate(1.8)` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 24px | 592x48@512,72 | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.595686) 0px 10px 12px -10px inset, c` |
| `div.peer-color-count-1.EmbeddedMessage.no-selection` | `none` | `rgba(85, 135, 0, 0.12)` | `rgba(255, 255, 255, 0.12)` | 6px | 464x42@442,339 | `none` |
| `button.Button.default.secondary` x4 | `blur(20px) saturate(1.8)` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 50% | 48x48@1056,796 | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.595686) 0px 10px 12px -10px inset, c` |
| `div.MessageSelectToolbar-inner` | `blur(20px) saturate(1.8)` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 24px | 592x32@512,852 | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.595686) 0px 10px 12px -10px inset, c` |
| `div.` | `none` | `rgba(0, 0, 0, 0.5)` | `rgba(0, 0, 0, 0.5)` | 0px | 1280x900@0,0 | `none` |

## gift-picker

| selector | backdrop-filter | bg light | bg dark | radius | size | shadow (light) |
|---|---|---|---|---|---|---|
| `div.modal-backdrop` | `none` | `rgba(0, 0, 0, 0.25)` | `rgba(0, 0, 0, 0.25)` | 0px | 1280x900@0,0 | `none` |
| `div.no-scrollbar` | `none` | `color(srgb 1 1 1 / 0.9)` | `color(srgb 0.129412 0.129412 0.129412 / 0.9)` | 41.168px | 388x48@446,190 | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, rgba(0, 0, 0, 0.05) 0px 1px 4px 0px` |
| `div.` | `none` | `color(srgb 1 1 1 / 0.9)` | `color(srgb 0.129412 0.129412 0.129412 / 0.9)` | 41.168px | 388x500@446,250 | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, rgba(0, 0, 0, 0.05) 0px 1px 4px 0px` |
| `div.left-header` | `none` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 0px | 320x64@16,16 | `none` |
| `div.` x3 | `none` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 41.168px | 288x804@32,-364 | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, rgba(0, 0, 0, 0.05) 0px 1px 4px 0px` |
| `div.MiddleHeaderPanesIsland._7zgs9ckg.opacity-transition` | `blur(20px) saturate(1.8)` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 24px | 592x48@512,72 | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.595686) 0px 10px 12px -10px inset, c` |
| `div.peer-color-count-1.EmbeddedMessage.no-selection` | `none` | `rgba(85, 135, 0, 0.12)` | `rgba(255, 255, 255, 0.12)` | 6px | 464x42@442,339 | `none` |
| `button.Button.default.secondary` x4 | `blur(20px) saturate(1.8)` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 50% | 48x48@1056,796 | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.595686) 0px 10px 12px -10px inset, c` |
| `div.MessageSelectToolbar-inner` | `blur(20px) saturate(1.8)` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 24px | 592x32@512,852 | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.595686) 0px 10px 12px -10px inset, c` |
| `div.` | `none` | `rgba(0, 0, 0, 0.5)` | `rgba(0, 0, 0, 0.5)` | 0px | 1280x900@0,0 | `none` |

## premium

| selector | backdrop-filter | bg light | bg dark | radius | size | shadow (light) |
|---|---|---|---|---|---|---|
| `div.modal-backdrop` | `none` | `rgba(0, 0, 0, 0.25)` | `rgba(0, 0, 0, 0.25)` | 0px | 1280x900@0,0 | `none` |
| `div.left-header` | `none` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 0px | 320x64@16,16 | `none` |
| `div.` x3 | `none` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 41.168px | 288x804@32,-364 | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, rgba(0, 0, 0, 0.05) 0px 1px 4px 0px` |
| `div.MiddleHeaderPanesIsland._7zgs9ckg.opacity-transition` | `blur(20px) saturate(1.8)` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 24px | 592x48@512,72 | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.595686) 0px 10px 12px -10px inset, c` |
| `div.peer-color-count-1.EmbeddedMessage.no-selection` | `none` | `rgba(85, 135, 0, 0.12)` | `rgba(255, 255, 255, 0.12)` | 6px | 464x42@442,339 | `none` |
| `button.Button.default.secondary` x4 | `blur(20px) saturate(1.8)` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 50% | 48x48@1056,796 | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.595686) 0px 10px 12px -10px inset, c` |
| `div.MessageSelectToolbar-inner` | `blur(20px) saturate(1.8)` | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | 24px | 592x32@512,852 | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, color(srgb 1 1 1 / 0.595686) 0px 10px 12px -10px inset, c` |
| `div.` | `none` | `rgba(0, 0, 0, 0.5)` | `rgba(0, 0, 0, 0.5)` | 0px | 1280x900@0,0 | `none` |

