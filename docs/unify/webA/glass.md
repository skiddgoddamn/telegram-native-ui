# Telegram Web A: стекло, токены, типографика, анимации

Источник: локальный клон telegram-tt (только чтение), `scratchpad/tt`. Здесь только числа, имена и короткие описания, код не скопирован (GPL).
Пути ниже относительно `src/`. Строки даны по исходникам на момент чтения.

**Запрещённый цвет:** `#8774e1` (фиолетовый акцент тёмной темы, `styles/themes.json:2` и производные) помечен как ЗАПРЕЩЁННЫЙ пользователем. В предложениях для кита он не используется и не предлагается. Встречается также `#766AC8` (тёмный chat-active / own), это другой оттенок, но тоже фиолетово-синий; в предложениях не применять.

Обозначения: `L` = light (`:root`), `D` = dark (`html.theme-dark` / `themes.json` / `.component-theme-dark`). Если D не указан, значение совпадает с L.

---

## 1. Где лежат токены

| Что | Файл |
|---|---|
| Базовые цвета, радиусы, тени, тайминги, z-index, glass-переменные (`:root`) | `styles/_variables.scss:22-475` |
| Тёмная тема для `html.theme-dark` (glass-light) | `styles/_variables.scss:428-434`, `styles/_mixins.scss:271-276` |
| Пара light/dark для runtime-смены темы (79 токенов) | `styles/themes.json:2-80` |
| Тёмный scope для компонентов `.component-theme-dark` | `styles/index.scss:530-608` |
| Шрифты, body, scrollbar, маски скролла | `styles/index.scss:14-50`, `:199-300` |
| Mixins стекла и keyframes рядов | `styles/_mixins.scss:222-493` |
| Композер-примитивы (радиусы, высоты, паддинги) | `styles/_composer-primitives.scss:3-20` |

---

## 2. CSS custom properties: полный перечень цветов

### 2.1 Runtime-пары light / dark (`styles/themes.json`)

Строка в скобках = строка в `themes.json`. Значения точно как в файле.

| Токен | L | D | Источник |
|---|---|---|---|
| `--color-primary` | `#3390EC` | `#8774E1` (ЗАПРЕЩЁН) | themes.json:2 |
| `--color-primary-opacity` | `#50A2E91E` | `#8378DB1E` | themes.json:3 |
| `--color-primary-opacity-hover` | `#50A2E940` | `#8378DB40` | themes.json:4 |
| `--color-primary-tint` | `#3390ec1a` | `#8774e11a` | themes.json:5 |
| `--color-primary-shade` | `#4a95d6` | `#7b71c6` | themes.json:6 |
| `--color-primary-shade-darker` | `#2b79c6` | `#7161bd` | themes.json:7 |
| `--color-background` | `#FFFFFF` | `#212121` | themes.json:8 |
| `--color-background-compact-menu` | `#FFFFFFBB` | `#212121DD` | themes.json:9 |
| `--color-web-app-browser` | `#FFFFFFBB` | `#0303038F` | themes.json:10 |
| `--color-background-compact-menu-hover` | `#00000011` | `#00000066` | themes.json:11 |
| `--color-background-secondary` | `#F4F4F5` | `#0F0F0F` | themes.json:12 |
| `--color-background-secondary-accent` | `#E4E4E5` | `#191919` | themes.json:13 |
| `--color-background-sidebar` | `#E4E4E5` | `#0F0F0F` | themes.json:14 |
| `--color-background-own` | `#E1FFC7` | `#766AC8` | themes.json:15 |
| `--color-background-selected` | `#F4F4F5` | `#2C2C2C` | themes.json:16 |
| `--color-background-own-selected` | `#d0ffac` | `#6549d4` | themes.json:17 |
| `--color-chat-hover` | `#F4F4F5` | `#2C2C2C` | themes.json:18 |
| `--color-chat-active` | `#3390EC` | `#766AC8` | themes.json:19 |
| `--color-chat-active-greyed` | `#60a7f0` | `#9288d3` | themes.json:20 |
| `--color-item-hover` | `#F4F4F5` | `#2C2C2C` | themes.json:21 |
| `--color-item-active` | `#EDEDED` | `#292929` | themes.json:22 |
| `--color-text` | `#000000` | `#FFFFFF` | themes.json:23 |
| `--color-text-own` | `#000000` | `#FFFFFF` | themes.json:24 |
| `--color-text-secondary-own` | `#707579` | `#AAAAAA` | themes.json:25 |
| `--color-text-secondary` | `#707579` | `#AAAAAA` | themes.json:26 |
| `--color-icon-secondary` | `#707579` | `#AAAAAA` | themes.json:27 |
| `--color-text-secondary-apple` | `#8E8E92` | `#AAAAAA` | themes.json:28 |
| `--color-borders` | `#DADCE0` | `#303030` | themes.json:29 |
| `--color-borders-input` | `#DADCE0` | `#5B5B5A` | themes.json:30 |
| `--color-dividers` | `#C8C6CC` | `#3B3B3D` | themes.json:31 |
| `--color-dividers-android` | `#E7E7E7` | `#0F0F0F` | themes.json:32 |
| `--color-links` | `#3390EC` | `#8774E1` (ЗАПРЕЩЁН) | themes.json:33 |
| `--color-gray` | `#C4C9CC` | `#717579` | themes.json:34 |
| `--color-list-icon` | `#ABAFB1` | `#A2A2A2` | themes.json:35 |
| `--color-default-shadow` | `#72727240` | `#1010109c` | themes.json:36 |
| `--color-light-shadow` | `#7272722B` | `#00000040` | themes.json:37 |
| `--color-active` | `#00C73E` | `#8774E1` (ЗАПРЕЩЁН) | themes.json:38 |
| `--color-active-darker` | `#00a734` | `#7b71c6` | themes.json:39 |
| `--color-green` | `#00C73E` | `#00C73E` | themes.json:40 |
| `--color-green-darker` | `#00A734` | `#00A734` | themes.json:41 |
| `--color-success` | `#00C73E` | `#00C73E` | themes.json:42 |
| `--color-text-meta-colored` | `#4DCD5E` | `#8378DB` | themes.json:43 |
| `--color-reply-hover` | `#F4F4F4` | `#272727` | themes.json:44 |
| `--color-reply-active` | `#E8E9E9` | `#2E2F2F` | themes.json:45 |
| `--color-reply-own-hover` | `#CFF5B8` | `#8775DA` | themes.json:46 |
| `--color-reply-own-active` | `#BEECAA` | `#917DEA` | themes.json:47 |
| `--color-accent-own` | `#45AF54` | `#FFFFFF` | themes.json:48 |
| `--color-message-meta-own` | `#4FAE4EFF` | `#FFFFFF88` | themes.json:49 |
| `--color-poll-check-own` | `#FFFFFF` | `#766AC8` | themes.json:50 |
| `--color-own-links` | `#3390EC` | `#FFFFFF` | themes.json:51 |
| `--color-code` | `#4a729a` | `#8774E1` (ЗАПРЕЩЁН) | themes.json:52 |
| `--color-code-own` | `#3c7940` | `#FFFFFF` | themes.json:53 |
| `--color-code-bg` | `#70757914` | `#00000080` | themes.json:54 |
| `--color-code-own-bg` | `#70757914` | `#00000050` | themes.json:55 |
| `--color-composer-button` | `#000000` | `#FFFFFF` | themes.json:56 |
| `--color-message-reaction` | `#ebf3fd` | `#2b2a35` | themes.json:57 |
| `--color-message-reaction-hover` | `#c5def9` | `#343147` | themes.json:58 |
| `--color-message-reaction-own` | `#c6eab2` | `#675CAF` | themes.json:59 |
| `--color-message-reaction-hover-own` | `#b5e0a4` | `#5B529B` | themes.json:60 |
| `--color-message-reaction-chosen-hover` | `#1a82ea` | `#7864dd` | themes.json:61 |
| `--color-message-reaction-chosen-hover-own` | `#3f9d4b` | `#f5f5f5` | themes.json:62 |
| `--color-message-non-contact` | `#cceebf` | `#AAAAAA` | themes.json:63 |
| `--color-voice-transcribe-button` | `#e8f3ff` | `#2a2a3c` | themes.json:64 |
| `--color-voice-transcribe-button-own` | `#cceebf` | `#8373d3` | themes.json:65 |
| `--color-topic-blue` | `#2F7772` | `#6ff9f0` | themes.json:66 |
| `--color-topic-yellow` | `#7F693B` | `#ffd67e` | themes.json:67 |
| `--color-topic-violet` | `#8B5A96` | `#cb86db` | themes.json:68 |
| `--color-topic-green` | `#44774A` | `#8eee98` | themes.json:69 |
| `--color-topic-rose` | `#9B576B` | `#ff93b2` | themes.json:70 |
| `--color-topic-red` | `#EB6858` | `#fb6f5f` | themes.json:71 |
| `--color-topic-grey` | `#6C6C6C` | `#999999` | themes.json:72 |
| `--color-forum-unread-topic-hover` | `#e9e9e9` | `#363636` | themes.json:73 |
| `--color-forum-hover-unread-topic-hover` | `#e2e2e2` | `#3f3f3f` | themes.json:74 |
| `--color-chat-username` | `#3C7EB0` | `#E9EEF4` | themes.json:75 |
| `--color-borders-read-story` | `#C4C9CC` | `#737373` | themes.json:76 |
| `--color-background-menu-separator` | `#0000001a` | `#ffffff1a` | themes.json:77 |
| `--color-web-app-placeholder` | `#EFEFF4` | `#333334` | themes.json:78 |
| `--color-hover-overlay` | `#00000006` | `#ffffff06` | themes.json:79 |
| `--color-toast-background` | `#202020` | `#000000` | themes.json:80 |

### 2.2 Токены только в `:root` (light, из `_variables.scss`), без пары в themes.json

Значения L из `styles/_variables.scss`. Для D: переопределяются в `index.scss:530-608` (`.component-theme-dark`) и в `_variables.scss:428-458` (`html.theme-dark`, `body.no-glass-effect`); остальные наследуют L.

| Токен | L | Источник L |
|---|---|---|
| `--color-text-lighter` | `#2e3939` | _variables.scss:90 |
| `--color-text-secondary-rgb` | `112, 117, 121` | :93 (от `$color-text-secondary`) |
| `--color-text-meta` | `#686c72` | :95 |
| `--color-text-meta-apple` | `#8c8c91` | :98 |
| `--color-text-meta-colored` | `#4fae4e` | :97 (в themes.json переопределён) |
| `--color-text-green` | `#4fae4e` | :99 |
| `--color-interactive-active` | `var(--color-primary)` | :108 |
| `--color-interactive-inactive` | `rgba(text-secondary-rgb, .25)` | :109 |
| `--color-interactive-buffered` | `rgba(text-secondary-rgb, .25)` | :110 |
| `--color-interactive-element-hover` | `rgba(text-secondary-rgb, .08)` (с glass; D: тот же, см. index.scss:602) | :111 |
| `--color-interactive-element-active` | `rgba(text-secondary-rgb, .16)` | :112 |
| `--color-interactive-element-rest` | `rgba(text-secondary-rgb, .12)` | :114; index.scss:595 |
| `--color-composer-button` | `#000000` (в themes.json) | :115 |
| `--color-primary-foreground` | `#ffffff` | :122 |
| `--color-primary-shade` | `mix(primary, black, 92%)` | :123 |
| `--color-primary-shade-darker` | `mix(primary, black, 84%)` | :124 |
| `--color-primary-opacity` | `rgba(primary, .2)` | :126 |
| `--color-primary-opacity-hover` | `rgba(primary, .25)` | :127 |
| `--color-primary-tint` | `rgba(primary, .1)` | :128 |
| `--color-active-darker` | `mix(green, black, 84%)` | :130 |
| `--color-error` | `#e53935` | :141 |
| `--color-error-background` | `#b3261e` | :142 |
| `--color-error-foreground` | `#ffffff` | :143 |
| `--color-error-shade` | `mix(error, black, 92%)` | :144 |
| `--color-warning` | `#fb8c00` | :147 |
| `--color-yellow` | `#fdd764` | :149 |
| `--color-marked` | `rgba(#fdd764, .5)` | :150 |
| `--color-orange` | `#d08a31` | :152 |
| `--color-light-coral` | `#d08a3133` | :153 |
| `--color-own-links` | `#ffffff` (в themes.json) | :157 |
| `--color-placeholders` | `#a2acb4` | :159 |
| `--color-list-icon` | `#ffffff` (в themes.json: `#ABAFB1`) | :161 |
| `--color-code` | `#4a729a` (в themes.json) | :163 |
| `--color-code-bg` | `rgba(text-secondary, .08)` | :164 |
| `--color-message-reaction` | `#ebf3fd` | :216 (`$color-message-reaction`, :57) |
| `--color-message-reaction-hover` | `#c5def9` | :217 |
| `--color-message-reaction-own` | `#cef0ba` | :218 |
| `--color-message-reaction-chosen-hover` | `#1a82ea` | :220 |
| `--color-message-non-contact` | `#cceebf` | :223 |
| `--color-message-story-mention-from` | `#4ef390` | :225 |
| `--color-message-story-mention-to` | `#74bcff` | :226 |
| `--color-reply-hover` | `blend(rgba(text-secondary,.08), white)` = `#F4F4F4`-ish | :228 |
| `--color-reply-active` | `blend(rgba(text-secondary,.16), white)` | :229 |
| `--color-reply-own-hover` | `blend(rgba(text-green,.12), #e1ffc7)` | :230 |
| `--color-reply-own-active` | `blend(rgba(text-green,.24), #e1ffc7)` | :231 |
| `--color-text-selection` | `rgba(primary-rgb, .3)` | :242 |
| `--color-avatar-story-unread-from` | `#34c578` | :245 |
| `--color-avatar-story-unread-to` | `#3ca3f3` | :246 |
| `--color-avatar-story-friend-unread-from` | `#c9eb38` | :247 |
| `--color-avatar-story-friend-unread-to` | `#09c167` | :248 |
| `--color-default-shadow` (в themes.json) | `#72727240` | :250 |
| `--color-light-shadow` (в themes.json) | `#7272722b` | :251 |
| `--color-skeleton-background` | `rgba(33,33,33,.15)` | :253 |
| `--color-skeleton-foreground` | `rgba(232,232,232,.2)` | :254 |
| `--color-scrollbar` | `rgba(90,90,90,.3)` | :256 |
| `--color-scrollbar-code` | `rgba(200,200,200,.3)` | :257 |
| `--color-forum-hover-unread-topic` | `#e9e9e9` | :261 |
| `--color-deleted-account` / `--color-archive` | `#9eaab5` | :263-264 |
| `--stars-gradient` | `linear-gradient(90deg, #FFAA00 0%, #FFCD3A 100%)` | :265 |
| `--color-stars` | `#FFAA00` | :267 |
| `--color-heart` | `#ff3c32` | :268 |
| `--color-gift-uncommon` / `-bg` | `#40A920` / `rgba(64,169,32,.15)` | :270-271 |
| `--color-gift-rare` / `-bg` | `#11AABE` / `rgba(17,170,190,.15)` | :272-273 |
| `--color-gift-epic` / `-bg` | `#955CDB` / `rgba(149,92,219,.15)` | :274-275 |
| `--color-gift-legendary` / `-bg` | `#BF7600` / `rgba(191,118,0,.15)` | :276-277 |
| `--color-negative-progress` | `#CE4C47` | :279 |
| `--premium-gradient` | `linear-gradient(84.4deg, #6C93FF -4.85%, #976FFF 51.72%, #DF69D1 110.7%)` | :393 |
| `--layer-blackout-opacity` | `0.1` | :395 |
| `--message-*` (incoming/outgoing, ~30 токенов на направление) | см. `_variables.scss:168-197` | |
| `--message-incoming-background` | `#ffffff` | :199 |
| `--message-incoming-selected` | `#e6e6e6` | :200 |
| `--message-outgoing-background` | `#e1ffc7` | :201 |
| `--message-outgoing-selected` | `#cbe6b3` | :202 |
| `--message-service-background` | `var(--action-message-bg)` | :205 |
| `--message-service-text` | `#ffffff` | :206 |
| `--message-media-background` | `#000000b3` | :208 |
| `--color-accent-own` (themes.json) | `#45AF54` | :212 |

Для D тёмного входного scope `.component-theme-dark` (`index.scss:530-608`) задаёт значения, которые в runtime берутся из `themes.json`. Ключевые: `--color-background` `rgb(33,33,33)` (:531), `--color-background-compact-menu` `rgb(33,33,33,.867)` (:532), `--color-background-compact-menu-hover` `rgb(0,0,0,.4)` (:533), `--color-background-secondary` `rgb(15,15,15)` (:536), `--color-text` `rgb(255,255,255)` (:546), `--color-text-secondary` `rgb(170,170,170)` (:548), `--color-borders` `rgb(48,48,48)` (:552), `--color-dividers` `rgb(59,59,61)` (:554), `--color-default-shadow` `rgb(16,16,16,.612)` (:559), `--color-light-shadow` `rgb(0,0,0,.251)` (:560), `--color-interactive-element-hover` `rgba(text-secondary-rgb,.08)` (:602), `--color-interactive-element-rest` `var(--color-gray)` ... (:595, 606, без glass: `--color-chat-hover`).

### 2.3 Прочие `:root` глобальные (не цвета)

| Токен | L | Источник |
|---|---|---|
| `--color-background-compact-menu` | `#FFFFFFBB` (D: `#212121DD`) | :71 / themes.json:9 |
| `--color-background-compact-menu-hover` | `#000000B2` (D: `#00000066`) | :72 |
| `--color-background-menu-separator` | `#0000001a` (D: `#ffffff1a`) | :73 |
| `--color-background-selected` | `#f4f4f5` (D: `#2C2C2C`) | :75 |
| `--color-background-own` | `#e1ffc7` (D: `#766AC8`) | :81 |
| `--color-toast-background` | `#202020` (D: `#000000`) | :116 |
| `--color-voice-transcribe-button` | `#e8f3ff` (D: `#2a2a3c`) | :118 |
| `--color-webpage-initial-background` | `#2e3939` | :107 |
| `--accent-color`, `--accent-background-color`, `--accent-background-active-color` | alias `--color-primary`, `--color-primary-tint`, `--color-primary-opacity-hover` | :133-135 |

---

## 3. Стекло (liquid glass)

### 3.1 Переменные стекла

| Токен | L | D | Источник |
|---|---|---|---|
| `--glass-tint` | `72%` | `70%` | _variables.scss:295, :431 |
| `--glass-tint` (no-glass / no backdrop-filter) | `100%` | `100%` | :439, :450 |
| `--glass-filter` | `blur(1.25rem) saturate(180%)` (из `$glass-filter`) | то же | :296; _mixins.scss:281 |
| `--glass-filter` (no-glass) | `none` | `none` | :440, :451 |
| `--glass-light-strength` | `100%` | `100%` | :302 |
| `--glass-light-strength` (no-glass) | `0%` | `0%` | :441, :452 |
| `--color-glass-highlight` | `rgba(255,255,255,.85)` | `rgba(255,255,255,.1)` | :299; _mixins.scss:272 |
| `--color-glass-reflection` | `rgba(255,255,255,.55)` | `rgba(255,255,255,.05)` | :300; _mixins.scss:273 |
| `--color-glass-rim` | `rgba(255,255,255,.2)` | `rgba(255,255,255,.03)` | :301; _mixins.scss:274 |
| `--shadow-glass` | `0 .25rem 1.25rem -.25rem rgba(0,0,0,.16), 0 0 0 1px rgba(0,0,0,.03)` | `0 .25rem 1.25rem -.25rem rgba(0,0,0,.48)` | :306; _mixins.scss:275 |
| `--shadow-glass-edge` (mixin) | `inset 0 1px 0 0 <highlight>, inset 0 -1px 0 0 <reflection>` | тот же шаблон с D-цветами | _mixins.scss:263 |
| `--shadow-glass-light` (mixin) | `edge, inset 0 .625rem .75rem -.625rem <highlight 70%>, inset 0 -.625rem .75rem -.625rem <reflection 70%>, inset 0 0 0 1px <rim>` | то же | _mixins.scss:264-268 |
| `--color-badge-muted` | `var(--color-list-icon)` | `var(--color-gray)` | _variables.scss:77, :430 |

Значения `highlight/reflection/rim` в `--shadow-glass-light` умножаются на `--glass-light-strength` через `color-mix` (`_mixins.scss:259-261`), поэтому при `no-glass` блики пропадают.

### 3.2 Миксины стекла (что делают)

| Миксин | Что делает | Источник |
|---|---|---|
| `with-glass` | Включает блок только при поддержке `backdrop-filter` и без `body.no-glass-effect` (через `:where`, без специфичности) | _mixins.scss:225-231 |
| `without-glass` | Блок для `body.no-glass-effect` и для `@supports not (backdrop-filter)` | _mixins.scss:233-241 |
| `glass-surface($color, $pseudo, $tint, $isFillOnHost)` | Host: `isolation:isolate; box-shadow: var(--shadow-glass)`. Фон-слой `::before/::after`: `position:absolute; inset:0; z-index:-1; border-radius:inherit; background-color: color-mix(color tint, transparent); backdrop-filter: var(--glass-filter); box-shadow: var(--shadow-glass-light); corner-shape: inherit`. С `$isFillOnHost` заливка идёт на host | _mixins.scss:304-335 |
| `glass-fill($color, $tint)` | Элемент сам: `background-color: color-mix(color tint, transparent); backdrop-filter: var(--glass-filter); box-shadow: shadow-glass-light, shadow-glass`. Только для листьев без blur-потомков | _mixins.scss:360-364 |
| `glass-surface-dark` | `glass-surface(#212121, tint: calc(var(--glass-tint) * 2.5 - 150%))`: при 72% даёт 30%, при 70% даёт 25%. Пропускает в 2.5 раза больше фона. Без glass: `box-shadow:none`, `::before` = `rgba(0,0,0,.2)` + `blur(25px)` | _mixins.scss:341-357 |
| `glass-menu($plain-filter: blur(10px))` | `background: var(--color-background-compact-menu)`; `backdrop-filter: $glass-filter`; `box-shadow: shadow-glass-light, shadow-glass`. Без glass: `$plain-filter`. `body.no-menu-blur`: фон `--color-background`, фильтр `none`. Без backdrop-filter: фон `--color-background` | _mixins.scss:403-420 |
| `glass-accent-button` | `--button-background-color: color-mix(primary max(tint, 80%), transparent)`; `backdrop-filter: var(--glass-filter)`; `box-shadow: $glass-accent-edge, shadow-glass`. `$glass-accent-edge` = `inset 0 1px 0 rgba(255,255,255,.25)` при `--glass-light-strength` | _mixins.scss:368-378 |
| `glass-text-color($color)` | `color: color-mix(color var(--glass-tint), var(--color-text))` | _mixins.scss:296-298 |
| `opaque-fill($color, $tint)` | `color-mix(color max(0%, (tint - 99%) * 100), transparent)`: непрозрачно только при tint 100% | _mixins.scss:288-290 |
| `glass-parts-fade($host)` | Дети меню: fade по `.not-open` у потомков, сам хост остаётся непрозрачным | _mixins.scss:426-452 |
| `glass-pane-rows` | Строки панели: `background:transparent`, анимация `rowHide`/`rowShow` с длительностью `--pane-slide-transition` (fallback `--slide-transition`), без анимации у `data-is-panel-snapped` | _mixins.scss:456-474 |
| `scroll-header-mask($shown, $height: 3.5rem, $fade: 1rem)` | Маска с градиентом (`transparent` к `#000`) шириной `height+fade`; `transition: mask-position .25s ease-out` | _mixins.scss:382-399 |
| `list-row-divider` | Разделитель: `height:.0625rem`; `box-shadow: inset 0 -.03125rem 0 0 var(--color-dividers)`; `inset-inline` 1rem (`$-list-row-divider-insets`: 1rem, 3.1875rem, 3.5rem, 3.875rem, 4.1875rem, 4.5rem) | _mixins.scss:524-559 |

### 3.3 Все стеклянные поверхности (где и с какими значениями)

Значения tint: `G` = `var(--glass-tint)` (72% L / 70% D, 100% без glass). Цвета фона — токены из 2.1.

| # | Поверхность | Миксин / свойства | Значения | Источник |
|---|---|---|---|---|
| 1 | Левая колонка `#LeftColumn` | `glass-surface(var(--left-column-surface-color), tint: var(--left-column-glass-tint))` | surface = `--color-background` (L #fff / D #212121); папки-экраны переключают на `--color-background-secondary`; tint = G; margin `1rem`; radius `--border-radius-island` (1.5rem); `corner-shape: squircle` | Main.scss:81-108, :85-87, :123 |
| 2 | Карточки и строки на левой колонке | `--color-island: color-mix(bg, tint)`, `--shadow-island: edge + 0 1px 4px 0 #0000000D` | tint = G | Main.scss:88-91 |
| 3 | Список чатов (`common`) | `with-glass`: `--color-chat-hover`, `--color-item-active` = interactive-element-hover/active; `background:transparent` | 0.08 / 0.16 альфа text-secondary | _common.scss:152-160 |
| 4 | Правая колонка `#RightColumn` | `glass-surface(var(--color-background-secondary), tint: var(--right-column-glass-tint))`; radius island; squircle; `transition: transform var(--layer-transition)` | tint = G; :110 `max(G,90%)`; :115 `100%` (условия см. в файле) | RightColumn.scss:3-35, :5, :27, :110, :115 |
| 5 | Modal gili (`.dialog`/`.panel`) | `glass-surface(var(--modal-background-color), tint: var(--modal-glass-tint))`; `--modal-background-color = --color-background-secondary`; `--modal-glass-tint = max(G, 90%)`; radius `--border-radius-modal` (2rem); `box-shadow: 0 .625rem 2rem rgb(0 0 0 / 18%)`; squircle; max-width 35rem | Modal.module.scss:4-13, :131-157 (tint 100% в :76, :203) |
| 6 | Modal ui (`.modal-dialog`) | `glass-surface(var(--modal-surface-color), tint: var(--modal-glass-tint))`; `--modal-glass-tint = max(G,90%)`; `box-shadow: 0 .25rem .5rem .125rem var(--color-default-shadow)`; `transition: transform .2s ease, opacity .2s ease`; min 17.5rem, max 35rem, margin 2rem auto, radius `--border-radius-modal` | ui/Modal.scss:95-135 (tint 100% в :153) |
| 7 | Меню (`.Menu .bubble`) | `glass-menu`; radius `--border-radius-menu` (1rem); padding `.5rem 0`; min-width 13.5rem; старт `scale(.85)`; `transition: opacity 150ms cubic-bezier(.2,0,.2,1), transform 150ms cubic-bezier(.2,0,.2,1)`; squircle | ui/Menu.scss:9-60 |
| 8 | Фон-оверлей меню | `.backdrop`: `position: fixed`, z `--z-menu-backdrop` (20), на весь экран | ui/Menu.scss:15-22 |
| 9 | Тост (`.Notification`) | `glass-light-dark` + `glass-light-shadows` (тёмные блики в обеих темах); `glass-fill(--color-toast-background, tint: max(G, 80%))`; без glass: `color-mix(toast 80%, transparent)` + `blur(.5rem)`; radius island 1.5rem; padding .9375rem; ширина контейнера 22rem; squircle | ui/Notification.scss:3-52 |
| 10 | Плашки меню компоуза | `glass-menu`, `glass-parts-fade(".ReactionSelector")` | CustomSendMenu.scss:30-50 | 
| 11 | Меню сообщения | `glass-menu`, `glass-parts-fade(".ReactionSelector")` | MessageContextMenu.scss:30-39 |
| 12 | Строка реакций | `glass-menu(blur(25px))` | ReactionSelector.scss:15-33; _reactionPicker.scss:9-17 |
| 13 | Выбор тона перевода | `glass-menu(blur(25px))` | TranslationToneSelector.module.scss:17 |
| 14 | Композер (пилюля) | `composer-pill` (padding .25rem, radius 1.5rem, bg `--color-background`); `glass-surface($pseudo: after)`; при раскрытом полях: `max(G, 90%)` | Composer.scss:444-456; _mixins.scss:495-499; _composer-primitives.scss:4, :8 |
| 15 | Иконка-эффект на аватаре (Composer, кнопка) | `glass-fill`, круг 1.5rem, без glass `border 1px solid var(--color-borders)` | Composer.scss:107-129 |
| 16 | Шапка чата `MiddleHeader` | `glass-surface` | MiddleHeader.scss:26 |
| 17 | Плавающая кнопка «вниз» | `glass-fill` | middle/ScrollDownButton.module.scss:27 |
| 18 | Нижняя панель выделения | `glass-fill` | MessageSelectToolbar.scss:47 |
| 19 | Футер `FooterActionBar` | `glass-fill` | FooterActionBar.module.scss:26 |
| 20 | Панели `MiddleSearch` | `glass-surface` (L/D), `max(G,90%)`, `glass-fill` | MiddleSearch.module.scss:49, :141, :177, :345, :370 |
| 21 | Голос-транскрипция | `glass-fill` | VoiceTranscription.module.scss:77, :93 |
| 22 | Аудиоплеер | `glass-fill` / `glass-surface` | panes/AudioPlayer.module.scss:179, :357 |
| 23 | Панель островка (MiddleHeaderPanesIsland) | `glass-fill`, `glass-pane-rows` | MiddleHeaderPanesIsland.module.scss:23, :33 |
| 24 | Панели левой колонки (ChatListPanes) | `glass-fill`, `glass-pane-rows`, radius squircle | ChatListPanes.module.scss:13-26 |
| 25 | Форумная панель | `glass-surface(tint: max(left-column-glass-tint, 90%), isFillOnHost)` | ForumPanel.module.scss:18 |
| 26 | Фильтр-кнопки папок (`ChatFolderTabList`) | `glass-fill` | ChatFolderTabList.module.scss:55 |
| 27 | Эффект-иконка чата | `glass-fill`, круг 1.25rem, icon .875rem | left/main/Chat.scss:185-200 |
| 28 | Кнопка «новый чат» / плавающая кнопка | `glass-accent-button` | NewChatButton.scss:32; FloatingActionButton.scss:38; LeftMain.scss:104 |
| 29 | Сайдбар папок (`FoldersSidebar`) | `glass-surface-dark`, radius island, width 4.5rem, margin `1rem 0 1rem 1rem`, squircle | FoldersSidebar.module.scss:3-18 |
| 30 | Загрузчик (UiLoader) | `glass-surface-dark` (фон блюр), `glass-fill` (1.5rem) | UiLoader.module.scss:51, :65, :126 |
| 31 | Тултип редактора | `glass-surface`, `glass-fill` | RichEditorTooltipContainer.module.scss:60, :68 |
| 32 | Drop-зона | `glass-fill(tint: max(G, 90%))` | DropTarget.scss:21 |
| 33 | Редактор AI-сообщения | `glass-fill(tint: --modal-glass-tint)` | AiMessageEditorModal.module.scss:59 |
| 34 | Кнопка-бот клавиатура | `glass-fill` | BotKeyboard.module.scss:69 |
| 35 | Статистика (карточки) | `glass-fill` | right/statistics/Statistics.module.scss:38 |
| 36 | Профиль | `glass-fill` (+ blur 0.5rem/1rem) | right/Profile.module.scss:119, :124, :131 |
| 37 | WebApp-таб | `glass-fill` + `blur(25px)` | modals/browser/WebAppTab.module.scss:386, :436 |
| 38 | Browser modal | `glass-surface`, `blur(1.5625rem)` | modals/browser/BrowserModal.module.scss:155, :160 |
| 39 | Stars badge (кнопка) | `background: rgba(0,0,0,.2)`, `blur(50px)` | ui/Button.scss:258-263 |
| 40 | Прозрачная кнопка | `rgba(255,255,255,.1)` фон, active `.2`, `blur(.5rem)` | ui/Button.scss:265-271 |
| 41 | Story viewer | `blur(1.25rem)` | story/StoryViewer.module.scss:629 |
| 42 | Round video recorder | `blur(1.25rem)` | middle/composer/RoundVideoRecorder.module.scss:48 |
| 43 | Эмодзи-пикер | `blur(4px)` | middle/composer/EmojiPicker.scss:153 |
| 44 | Групповой звонок | `blur(25px)` / `blur(50px)` | calls/group/GroupCall.module.scss:216, :279 |
| 45 | Модалки подарков | `blur(25px)` (3 шт.) и `blur(12px)`, `blur(50px)`, `blur(2rem)` | GiftInfoModal.module.scss:108; GiftCraftModal.module.scss:364, :391; GiftCraftSelectModal.module.scss:161; UniqueGiftHeader.module.scss:50; OneTimeMediaModal.module.scss:16 |
| 46 | QR-модалки | `blur(1rem)` (4 шт.) | modals/qrCode/QrCodeModal.module.scss:10, :199; QrCodeFeePill.module.scss:24; QrCodeThemeEditor.module.scss:15, :144 |
| 47 | Пикеры | `blur(50px)` | common/pickers/ChatOrUserPicker.scss:156; modals/browser/WebAppGridItem.module.scss:27 |
| 48 | Профиль/музыка/подарки | `blur(10px)`, `blur(100px)`, `blur(.5rem)` | ProfileMusicStrip.module.scss:32; ProfileInfo.module.scss:357; SavedGift.module.scss:56, :83; GiftAttributeItem.module.scss:85, :90 (`brightness(.8)`) |
| 49 | Статус-меню | `blur(25px)` | left/main/StatusPickerMenu.module.scss:23 |
| 50 | Блок вложений | `blur(10px)` | middle/composer/AttachmentModalItem.module.scss:86 |
| 51 | Прочие с `backdrop-filter: none` (отключение на гибких слоях) | не поверхности | UiLoader:103,138; ProfileInfo:61; Main.scss:285; Menu.scss:130; MessageContextMenu.scss:27 и др. |

Итого: ~100 стеклянных поверхностей. По миксинам: `glass-surface` 18 вызовов, `glass-fill` 24, `glass-menu` 6, `glass-accent-button` 3, `glass-surface-dark` 2; сырых `backdrop-filter` с блюром 49 строк (`grep -rn backdrop-filter src --include=*.scss`).

### 3.4 Поведение без стекла (fallback)

- `body.no-glass-effect` (настройка «Glass Effect» выкл): tint 100%, фильтр `none`, свет 0%, `--color-interactive-element-rest: var(--color-chat-hover)`, `--color-badge-muted: var(--color-gray)` (_variables.scss:438-446).
- `@supports not (backdrop-filter: blur(0))`: то же (_variables.scss:448-458).
- Тёмный fallback для `glass-surface-dark`: `rgba(0,0,0,.2)` + `blur(25px)` (_mixins.scss:349-356).
- Меню без glass: `blur(10px)` по умолчанию (`glass-menu`).
- `body.no-menu-blur`: меню без блюра, фон `--color-background` (_mixins.scss:412-415).

---

## 4. Радиусы и corner-shape

| Токен | Значение | Источник |
|---|---|---|
| `--border-radius-button` | 1.75rem | _variables.scss:283 |
| `--border-radius-button-tiny` | 1.125rem | :284 |
| `--border-radius-modal` | 2rem | :285 |
| `--border-radius-menu` | 1rem | :286 |
| `--border-radius-list-item` | 1rem | :287 |
| `--border-radius-island` | 1.5rem | :288 |
| `--border-radius-pane` | 1.5rem | :289 |
| `--border-radius-default` | 1rem | :307 |
| `--border-radius-default-small` | .625rem | :308 |
| `--border-radius-default-tiny` | .375rem | :309 |
| `--border-radius-messages` | .9375rem | :310 (iOS 1rem, index.scss:94) |
| `--border-radius-messages-small` | .375rem | :311 (iOS .5rem, index.scss:95) |
| `--border-radius-forum-avatar` | 33.3333% | :312 |
| `--composer-pill-radius` | 1.5rem | _composer-primitives.scss:4 |
| `--composer-control-radius` | 1.25rem | :5 |
| `--composer-embed-radius` | .5rem | :7 |
| `--composer-pill-padding` | .25rem | :8 |

`corner-shape: squircle` стоит примерно на 45 поверхностях (Main.scss:108, RightColumn.scss:31, FoldersSidebar.module.scss:18, Modal.module.scss:157, ui/Modal.scss:130, Menu.scss:52, Notification.scss:52, Avatar.scss:185-230, Media.scss:62-80, ListItem.scss:64, Island.module.scss:9, Row.module.scss:29, ChatListPanes.module.scss:23, Composer-маски, DropTarget.scss:29 и др.). Внутри стекла `::before` берёт `corner-shape: inherit` (_mixins.scss:333). Свойство без `@supports`-обёртки в grep не найдено.

Тени островов: `--shadow-island: 0 1px 4px 0 #0000000D` (:290), `--shadow-pane: 0 1px 5px -1px rgba(0,0,0,.21)` (:291), `--shadow-footer: 0 1px 8px 1px rgba(0,0,0,.12)` (:292), `--shadow-chat-list-panel: 0 1px 8px 0 rgba(0,0,0,.1)` (:293).

---

## 5. Типографика

| Токен / правило | Значение | Источник |
|---|---|---|
| `--font-family` | `"Roboto", -apple-system, BlinkMacSystemFont, "Apple Color Emoji", "Segoe UI", Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif` | index.scss:16-17 |
| `--font-family` (iOS/macOS) | `system-ui, -apple-system, BlinkMacSystemFont, "Roboto", "Apple Color Emoji", "Helvetica Neue", sans-serif` | index.scss:75-77 |
| `--font-family` (fa) | `"Vazirmatn", "Roboto", ...` | index.scss:83-89 |
| `--font-family-monospace` | `"Cascadia Mono", "Roboto Mono", "Droid Sans Mono", 'SF Mono', "Menlo", "Ubuntu Mono", "Consolas", monospace` | index.scss:18-19 |
| `--font-family-numbers-rounded` | `ui-rounded, "Numbers Rounded", "Roboto", "Helvetica Neue", sans-serif` | index.scss:20 |
| `--font-family-rounded` | `"Nunito", "Roboto", "Helvetica Neue", sans-serif` (iOS: `ui-rounded, "Nunito", ...`) | index.scss:21, :75 |
| `--font-family-condensed` | `"Roboto Condensed", "Roboto", "Helvetica Neue", sans-serif` | index.scss:22 |
| `--font-weight-normal` | 400 | _variables.scss:412 |
| `--font-weight-medium` | 500 | :413 |
| `--font-weight-semibold` | 500 (iOS/macOS 600) | index.scss:23, :78 |
| body | `16px`, `line-height: 1.5`, `font-weight: var(--font-weight-normal)`, `-webkit-font-smoothing: antialiased` | index.scss:36-44 |
| Текст сообщения | `var(--message-text-size, 1rem)`; iOS `1.0625rem`; мета/вторичный `calc(size - .125rem)` | middle/message/_message-content.scss:14, :258-262, :288 |
| Заголовок чата (шапка) | 1.125rem / 1.5rem, medium; macOS 1.0625rem semibold | MiddleHeader.scss:162-177 |
| Подзаголовок шапки (статус, typing) | .875rem / 1.125rem | MiddleHeader.scss:308-309 |
| Аватар в шапке | 1.0625rem | MiddleHeader.scss:290-291 |
| Заголовок строки списка (h3) | semibold (`--font-weight-semibold`) | ui/ListItem.scss:258-260 |
| typing-status в строке | 1rem | ListItem.scss:246 |
| Контакт/username строки | .875rem / 1.25rem | ListItem.scss:270-272 |
| Текст композера | `var(--composer-text-size, 1rem)`; line-height `--composer-input-line-height` | common/Composer.scss:1059-1060 |
| Иконка композера | `--composer-icon-size: 1.5rem` | _composer-primitives.scss:18 |
| Иконка эффекта | 1rem | Composer.scss:121 |
| Бейдж чата (иконка) | .875rem | left/main/Chat.scss:199, :220 |
| Мелкие подписи | .75rem (forms.scss:14; MiddleHeader.scss:111, :361; Menu.scss:116) | |
| Самые мелкие | .625rem | _message-content.scss:1146 |
| Крупная иконка в шапке | 2.125rem (селектор в блоке, MiddleHeader.scss:274) | MiddleHeader.scss:274 |

Шкала (по частоте в кодовой базе): .625, .75, .875, 1, 1.0625, 1.125, 1.25, 1.5, 1.625, 1.75, 2.125rem. Основной текст 1rem, мета .875rem, шапка 1.125rem.

---

## 6. Длительности и кривые

### 6.1 Глобальные (`:root`, `html`)

| Токен | L | iOS (`body.is-ios`) | Android | Источник |
|---|---|---|---|---|
| `--layer-transition` | `300ms cubic-bezier(0.33, 1, 0.68, 1)` | `650ms cubic-bezier(0.22, 1, 0.36, 1)` | — | _variables.scss:397, :419 |
| `--layer-transition-behind` | `300ms cubic-bezier(0.33, 1, 0.68, 1)` | `650ms cubic-bezier(0.33, 1, 0.68, 1)` | — | :398, :420 |
| `--slide-transition` | `300ms cubic-bezier(0.25, 1, 0.5, 1)` | `450ms cubic-bezier(0.25, 1, 0.5, 1)` | `350ms cubic-bezier(0.16, 1, 0.3, 1)` | :399, :421, :425 |
| `--top-stack-transition` | `450ms cubic-bezier(0.25, 1, 0.5, 1)` | — | — | :400 |
| `--mask-glide-transition` | `150ms` | — | — | :401 |
| `--select-transition` | `200ms ease-out` | — | — | :402 |
| `--chat-transform-transition` | `0.2s ease-out` | — | — | :403 |
| `--composer-embedded-message-duration` | `150ms` | — | — | _composer-primitives.scss:15 |
| `--composer-input-grow-duration` | `100ms` | — | — | :16 |
| `--pane-slide-transition` | `0s` при `body.no-page-transitions` | — | — | index.scss:104 |

### 6.2 Частотность в кодовой базе

- Длительности: `0.15s` (191 раз), `0.2s` (133), `0.25s` (99), `150ms` (71), `200ms` (63), `0.3s` (54), `250ms` (30), `300ms` (28), `0.4s` (23), `0.1s` (21), `0s` (16), `0.5s` (10), `350ms` (8), `450ms` (5).
- Кривые: `ease-in-out` (117), `ease-out` (116), `ease-in` (29), `linear` (48).
- Именные `cubic-bezier` (частые): `(0.34, 1.56, 0.64, 1)` (11, пружинящий, овершут), `(0.25, 1, 0.5, 1)` (5, = slide), `(0.4, 0, 0.6, 1)` (4, skeleton/wave), `(0.37, 0, 0.63, 1)` (4), `(0.33, 1, 0.68, 1)` (4, = layer), `(0.29, 0.81, 0.27, 0.99)` (4), `(0.2, 0, 0.2, 1)` (4, = menu).
- Скролл: `scrollbar-color .3s ease` (index.scss:206), маска скролла `mask-size 200ms ease`, `mask-position 200ms ease` (index.scss:276-279).
- Menu: `opacity 150ms cubic-bezier(0.2, 0, 0.2, 1), transform 150ms cubic-bezier(0.2, 0, 0.2, 1)` (ui/Menu.scss:50).
- Modal ui: `transform .2s ease, opacity .2s ease` (ui/Modal.scss:126-128).
- Правая колонка: `transform var(--layer-transition)` (RightColumn.scss:29).
- Скролл-маска заголовков: `mask-position .25s ease-out` (_mixins.scss:394).
- Ряды панелей: `var(--pane-slide-transition, var(--slide-transition)) forwards` (_mixins.scss:460).

---

## 7. Keyframes

Всего `@keyframes` в `src`: 166 (`grep -rn '@keyframes' src`). Ниже глобальные и стеклянные, с значениями.

| Имя | Значения | Источник |
|---|---|---|
| `rowShow` | `0%, 40% { opacity: 0 }` (далее inline-opacity) | _mixins.scss:480-485 |
| `rowHide` | `20%, 100% { opacity: 0 }` | _mixins.scss:487-492 |
| `file-hover-open-opacity` | `to { opacity: .65 }`; применяется `250ms ease-in-out 250ms 2 alternate` | index.scss:119-127 |
| `panelOpen` (gili modal) | from `translateY(1rem) scale(.98)`, opacity 0 → to `translateY(0) scale(1)`, opacity 1 | gili/modal/Modal.module.scss:377-387 |
| `panelClose` | обратное | :389-399 |
| `backdropOpen` | `transparent` → `rgb(0 0 0 / 30%)` | :401-409 |
| `backdropClose` | обратное | :411-418 |
| `ai-rewrite-sheen` | `from: translateX(-100%)`; `68%, to: translateX(var(--sheen-width))` | common/Composer.scss:90-98 |
| `ai-rewrite-comet` | `to: rotate(1turn)` | Composer.scss:101-105 |
| `show-send-as-button` | старт `scale(0)` | Composer.scss:137-140 |
| `wave` (skeleton в кнопке) | `0%: translateX(-100%)`, `50%, 100%: translateX(100%)`; `2s cubic-bezier(0.4, 0, 0.6, 1) infinite`; фон `linear-gradient(to right, transparent, --color-skeleton-foreground, transparent)` | ui/Button.scss:400-416 |
| `skeleton-pulse`, `skeleton-wave`, `skeleton-fast-wave` | скелетоны | ui/placeholder/Skeleton.scss:37, :64, :91 |
| `settings-highlight` | подсветка настроек | left/settings/Settings.scss:82 |
| `fadeIn` / `fade-in` / `fade-out` (повторяются в ~10 файлах) | opacity | разные, см. grep |
| `dot-animation`, `dot-animation-rtl` | точки «печатает» | common/DotAnimation.scss:26-32 |
| `live-tail-message-mount` | появление сообщения | middle/MessageList.scss:709 |
| `sticky-topic-hold` / `-collapse` / `-reveal` | sticky-тема | MessageList.scss:714-727 |
| `voice-word-enter`, `voice-word-settle`, `voice-halo-*`, `voice-label-in`, `voice-field-unfold` | голос | middle/composer/VoiceTranscription.module.scss |
| `record-indicator-pulse`, `grow-control`, `hide-control` | запись голоса | middle/composer/VoiceRecordBar.module.scss:58-84 |
| `wallet-*` (`card-fold`, `card-fade`, `twinkle`, `title-in/out`, `sheen-pass`, `sheen-fade`, `gram-icon-appear`) | кошелёк | modals/wallet/*.module.scss |
| `gradient-spin`, `shine-run`, `shine-reveal`, `shine-hide` | GRAM-перевод | middle/message/actions/GramTransfer.module.scss:123-216 |
| `marqueeScroll`, `marqueeStartMaskIn/Out` | бегущая строка | ui/Marquee.module.scss:91-115 |
| `cropExpand`, `layersExpand` | медиа-редактор | ui/mediaEditor/MediaEditor.module.scss:159, :1276 |
| `progress` | прогресс историй | story/StoryProgress.module.scss:43 |
| `waveGrow` | визуальный эффект | main/visualEffects/WaveContainer.module.scss:33 |
| `spoiler-reveal`, `pulse-opacity-light`, `dots-animation`, `circle-cut`, `opacity-breath` | спойлер | common/spoiler/Spoiler.module.scss:67-79; MediaSpoiler.module.scss:178-198 |
| `particle`, `sparkle` | эффекты | reactions/CustomEmojiEffect.module.scss:23; Sparkles.module.scss:51 |
| `fadeOpacityBreath` | таб WebApp | modals/browser/WebAppTab.module.scss:42 |
| `pie-slim-in/out` | статистика | right/statistics/Statistics.module.scss:100-117 |
| `thinking-glare` | «думает» | iv/RichContent.module.scss:164 |

---

## 8. Что применить в ките

1. **Токен стекла:** `--glass-filter: blur(1.25rem) saturate(180%)` (заменить на `blur(20px) saturate(180%)` для совместимости). Источник: _mixins.scss:281.
2. **Tint стекла:** `--glass-tint: 72%` (light) / `70%` (dark), при выключенном стекле `100%`. Источник: _variables.scss:295, :431, :439.
3. **Кромка стекла:** `--color-glass-highlight` (light .85, dark .1), `--color-glass-reflection` (light .55, dark .05), `--color-glass-rim` (light .2, dark .03). Тень: `--shadow-glass` light `0 .25rem 1.25rem -.25rem rgba(0,0,0,.16), 0 0 0 1px rgba(0,0,0,.03)`, dark `…rgba(0,0,0,.48)`. Источник: _variables.scss:299-306, _mixins.scss:272-275.
4. **Рецепт поверхности:** `glass-surface` (фон-псевдоэлемент с `backdrop-filter` и `corner-shape: inherit`, host с `isolation:isolate`) и `glass-fill` (для листьев без блюр-потомков). Общий фильтр через переменную, без магических чисел. Источник: _mixins.scss:304-364.
5. **Fallback:** `no-glass` и `@supports not (backdrop-filter)` сводят tint к 100%, фильтр к `none`, свет к 0%. Сделать один класс `body.no-glass-effect` и один `@supports`. Источник: _variables.scss:438-458.
6. **Меню:** `--border-radius-menu: 1rem`, padding `.5rem 0`, min-width 13.5rem, transition `150ms cubic-bezier(.2,0,.2,1)`, старт `scale(.85)`. Фон `--color-background-compact-menu` (light `#FFFFFFBB`, dark `#212121DD`). Источник: ui/Menu.scss:24-54, _variables.scss:71, themes.json:9.
7. **Модалка:** radius 2rem (`--border-radius-modal`), tint `max(glass-tint, 90%)`, тень `0 .625rem 2rem rgb(0 0 0 / 18%)`, ширина 35rem, анимация панели `translateY(1rem) scale(.98)` → 0/1 за 300 мс с `opacity`. Источник: gili/modal/Modal.module.scss:131-157, :377-387.
8. **Тост:** `glass-fill` над `--color-toast-background` с tint `max(glass-tint, 80%)`; текст белый; radius island 1.5rem. Источник: ui/Notification.scss:26-52.
9. **Фон-hover на стекле:** не непрозрачный `--color-chat-hover`, а `--color-interactive-element-hover` = `rgba(text-secondary-rgb, .08)`, active `.16`, rest `.12`. В компонентах со стеклом переопределять `--color-chat-hover` и `--color-item-active`. Источник: _variables.scss:111-114; _common.scss:152-160; ui/Menu.scss:28-32; RightColumn.scss:9-13.
10. **Радиусы:** шкала island 1.5rem, pane 1.5rem, modal 2rem, menu 1rem, list-item 1rem, button 1.75rem, button-tiny 1.125rem, default .625rem/.375rem. `corner-shape: squircle` на всех поверхностях стекла. Источник: _variables.scss:283-311.
11. **Типошкала:** body 16px / 1.5; сообщение 1rem (iOS 1.0625rem); заголовок шапки 1.125rem / 1.5rem medium; подпись .875rem / 1.125rem; строка списка h3 semibold, контакт .875rem / 1.25rem; мелочь .75rem и .625rem. Веса 400 / 500 / 600 (iOS). Источник: index.scss:16-44, _variables.scss:412-413, MiddleHeader.scss:162-177, ListItem.scss:246-272.
12. **Длительности:** `layer 300ms cubic-bezier(.33,1,.68,1)`, `slide 300ms cubic-bezier(.25,1,.5,1)`, `menu 150ms cubic-bezier(.2,0,.2,1)`, `modal .2s ease`, `scroll-mask .25s ease-out`. iOS: layer 650ms, slide 450ms. Android: slide 350ms `cubic-bezier(.16,1,.3,1)`. Источник: _variables.scss:397-402, :419-425.
13. **Тёмная поверхность:** `glass-surface-dark` (фон `#212121`, tint `G*2.5-150%`, пропускает в 2.5 раза больше фона) для сайдбара папок и загрузчика, с fallback `rgba(0,0,0,.2)` + `blur(25px)`. Источник: _mixins.scss:341-357.
14. **Акцент на стекле:** `glass-accent-button`: фон primary с `max(tint,80%)`, верхняя белая кромка `inset 0 1px 0 rgba(255,255,255,.25)`. Источник: _mixins.scss:368-378.
15. **Не брать:** `#8774e1` и производные (ЗАПРЕЩЁН). Фиолетовые пары `#766AC8`, `#6549d4` в тёмной теме не переносить без отдельного решения.
