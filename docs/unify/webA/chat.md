# Telegram Web A — дизайн-метрики чата

Источник: локальный клон telegram-tt (только чтение), `scratchpad/tt/src`. Числа взяты из SCSS и переведены в конечные значения. Код не копировался.

Допущения:
- 1rem = 16px (базовый размер html в tt). Значения в rem приведены к px в скобках.
- `light` / `dark` — тема приложения (`html.theme-dark`). Если совпадают, указано «=».
- Цвета пузырей по умолчанию берутся из темы чата (`util/theme.ts`), поэтому для них указаны дефолтные значения, а не константы.
- Пути к файлам относительно `src/`.

Легенда мест: `[файл:строка]` — точка в источнике.

---

## 1. Токены радиусов

| Токен | light | dark | Источник |
|---|---|---|---|
| `--border-radius-messages` (большой радиус пузыря) | 0.9375rem (15px) | = | `styles/_variables.scss:310` |
| `--border-radius-messages-small` (радиус «склеенного» угла) | 0.375rem (6px) | = | `styles/_variables.scss:311` |
| `--border-radius-messages` (старое значение, не используется в tt-сборке по умолчанию) | 1rem (16px) | — | `styles/index.scss:94-95` |
| `--composer-pill-radius` (пилюля композера) | 1.5rem (24px) | = | `styles/_composer-primitives.scss:3` |
| `--composer-control-radius` (кнопка-капсула) | 1.25rem (20px) | = | `styles/_composer-primitives.scss:4` |
| `--composer-embed-radius` (блок ответа в композере) | 0.5rem (8px) | = | `styles/_composer-primitives.scss:5` |
| `--border-radius-default` | 1rem (16px) | = | `styles/_variables.scss:307` |
| `--border-radius-messages` у `.MessageMeta` (капсула времени) | 0.625rem (10px) | = | `components/middle/message/MessageMeta.scss:14` |
| Реакция-чип `border-radius` | 1.75rem (28px) | = | `components/middle/message/reactions/ReactionButton.module.scss:19` |
| Заголовок чата `border-radius` | 2rem (32px) | = | `components/middle/MiddleHeader.scss:24` |
| Блок «ответа» (EmbeddedMessage) | `--border-radius-messages-small` (6px) | = | `components/common/embedded/EmbeddedMessage.scss:17` |
| Служебная капсула (дата, action-message) | `--border-radius-messages` (15px) | = | `components/middle/MessageList.scss:360` |
| Пузырь: `corner-shape` | не задан (обычный border-radius, squircle в пузырях не используется) | = | поиск по `components/middle/message` дал 0 совпадений |

Углы пузыря (`Message.scss`):
- Базовое: все 4 угла = `--border-radius-messages` [`components/middle/message/Message.scss:58-61`].
- Входящий, не первый в группе (`:not(.own):not(.first-in-group):not(.last-in-group)`): левые углы = small [`Message.scss:199-202`].
- Первый в группе, не последний: нижний левый = small [`Message.scss:196-197`].
- Последний в группе, не первый: верхний левый = small [`Message.scss:205-208`].
- Исходящий: зеркально для правых углов [`Message.scss:255-270`].
- Угол хвостика (`.has-appendix`, последний в группе) = 0 [`Message.scss:212-214`, `272-274`].
- Пузырь с inline-кнопками: нижние углы = small [`Message.scss:172-175`].

---

## 2. Пузыри: размеры, отступы, геометрия

| Элемент | light / dark | Источник |
|---|---|---|
| `.Message` margin-bottom (между сообщениями) | 0.375rem (6px) | `Message.scss:66` |
| `.Message.last-in-group` margin-bottom | 0.625rem (10px); на `max-width: 600px` — 0.4375rem (7px) | `Message.scss:144-150` |
| `.Message.last-in-list` margin-bottom | 0.375rem (6px) | `Message.scss:154-158` |
| Входящий: отступ слева под аватар | 2.5rem (40px); mobile ≤600px: 2.875rem (46px) | `Message.scss:184-226` |
| Исходящий mobile: padding-right | 0.25rem (4px) | `Message.scss:283-285` |
| Аватар: отступ от пузыря | margin-right 0.3125rem (5px), position absolute, bottom 0 | `Message.scss:95-104` |
| Ширина пузыря входящего (`--max-width`) | 29rem (464px) | `Message.scss:47` |
| Ширина пузыря исходящего | 30rem (480px); ≥1921px: 30vw | `Message.scss:243`, `:280` |
| Padding пузыря (solid) | `0.3125rem 0.5rem 0.375rem` (5px 8px 6px); iOS: bottom 0.4375rem (7px) | `_message-content.scss:490`, `:499-501` |
| Контейнер ленты (`--messages-container-width`) | 47.5rem (760px); ≥1921px: 50vw | `styles/_variables.scss` (блок `:root`, около строк 313-316) |
| Межстрочный интервал текста пузыря | line-height 1.3125 | `_message-content.scss:73` |
| Размер текста | `--message-text-size`, по умолчанию 16px (iOS 17px, macOS 15px) | `config.ts:162-164` |
| Вертикальный padding блока EmbeddedMessage | 0.1875rem (3px) | `components/common/embedded/EmbeddedMessage.scss:16` |

Хвостик (appendix):
- SVG 9×20 в разметке (`MessageAppendix.tsx:10`), в CSS: width 0.5625rem (9px), height 1.125rem (18px), bottom -0.0625rem (-1px), `overflow: hidden`, `font-size: 1rem` [`_message-content.scss:514-520`].
- Заливка хвостика = фон пузыря (`.corner` fill = `--background-color`), для исходящего задан отдельно [`_message-content.scss:519`].
- Хвостик показывается только у `.has-appendix`, то есть у последнего сообщения в группе [`_message-content.scss:510-512`].

Текст и типографика:
- Текст пузыря: `font-size: var(--message-text-size)`; на iOS/macOS 16px-варианты через `calc(... - 0.125rem)` [`_message-content.scss:258-262`].
- Ссылки: цвет `--color-links`; подсветка поиска 25%/15% [`_message-content.scss:273-279`].
- Заголовок пересылки/имени: font-size `calc(text-size - 0.125rem)` (14px), line-height 1.25, цвет `--accent-color` [`_message-content.scss:288-291`].
- Текстовая шапка ответа и подписи: `EmbeddedMessage` font-size `calc(text-size - 0.125rem)`, line-height 1.125rem (18px) [`EmbeddedMessage.scss:19-21`].

### Цвета пузыря

Фон пузыря задаётся через `--message-incoming-background` / `--message-outgoing-background`, которые заполняются из темы чата (`util/theme.ts:253-290`, функция `buildBubbleVariables`).

| Роль | light | dark | Источник |
|---|---|---|---|
| Входящий фон (без пользовательской темы) | #ffffff (`--color-background`) | #212121 (`themes.json` `--color-background`); при `baseTheme: night` — #1d1d1d | `styles/_variables.scss:199`, `util/theme.ts:30`, `:328-331` |
| Исходящий фон (без пользовательской темы) | #E1FFC7 (`$color-light-green`) | #766AC8 (`--color-background-own`) | `styles/_variables.scss:201`, `styles/themes.json` (`--color-background-own`) |
| Исходящий фон выбранного | #cbe6b3 | = (вычисляется из фона, `--color-background-own-selected` #d0ffac / #6549d4 в themes) | `_variables.scss:202`, `styles/themes.json` |
| Текст входящего | #000000 | #FFFFFF (`--color-text`) | `_variables.scss:` блок `@each $direction`, `themes.json` |
| Текст исходящего | #000000 | #FFFFFF (`--color-text-own`) | `themes.json` `--color-text-own` |
| Мета (время) входящего | #404040 (`--message-incoming-meta`) | #AAAAAA (`--color-text-secondary`) | `_variables.scss` (блок `@each $direction`), `themes.json` |
| Мета (время) исходящего | #4FAE4E (`--color-message-meta-own`) | #FFFFFF88 | `themes.json` `--color-message-meta-own` |
| Accent (галочки исходящего) | #4FAE4E (`--color-accent-own`) | #FFFFFF | `themes.json` `--color-accent-own` |
| Ссылки входящего | #000000 | #8774E1 (`--color-links`) | `_variables.scss`, `themes.json` |
| Ссылки исходящего | #3390EC | #FFFFFF (`--color-own-links`) | `themes.json` |
| Служебный/action фон (`--action-message-bg`) | #00000040 (светлый, без паттерна) | #00000080 | `util/wallpaper/index.ts:27-28`, `:186` |
| Служебный текст | #ffffff | = | `_variables.scss:206` |
| Tint (ховер подложки) входящего | #0000001f, hover #0000003d | = | `_variables.scss` блок `@each $direction` |
| Tint исходящего | `accent` с альфой 1f/3d (из палитры) | = | `util/theme.ts:275-276` |
| Ripple | #ffffff14 (light: белый 8%) | = | `_variables.scss` блок `@each` |
| Selected входящего | #e6e6e6 | из палитры | `_variables.scss:200` |
| Selected исходящего | #cbe6b3 | из палитры | `_variables.scss:202` |
| Выделение текста (исходящее) | #bbde9f | = | `_variables.scss:203` |
| Таблица в тексте | фон #0000000d, рамка #0000001a | = | `_variables.scss` блок `@each` |

---

## 3. Время, галочки, капсула меты

`components/middle/message/MessageMeta.scss`

| Элемент | Значение | Строка |
|---|---|---|
| Капсула меты на медиа: высота | 1.25rem (20px) | `:12` |
| Капсула: радиус | 0.625rem (10px) | `:14` |
| Капсула: padding | 0 0.25rem (0 4px) | `:11` |
| Капсула: фон | rgba(153,153,153,0.6) | `:19` |
| Капсула на медиа (`.media.no-footer`): высота | 1.125rem (18px); padding 0 5px 0 6px; фон rgba(0,0,0,0.2); right/bottom 0.25rem (4px) | `:66-82` (блок `.media.no-footer &`) |
| Текст времени, цены, просмотров | 0.75rem (12px), `white-space: nowrap` | `:22-29` |
| Время: margin-right | 0.25rem (4px) | `:46` |
| Иконка глаза: font-size 1.125rem (18px), margin 0 6px 0 2px | — | `:70-74` |
| Статус отправки (галочки): font-size 1.1875rem (19px), margin-left -0.1875rem (-3px) | — | `:122-127` |
| Галочки исходящего: цвет `--color-accent-own` | #4FAE4E (light), #FFFFFF (dark) | `:127` |
| Мета на сплошном фоне (`.has-solid-background`): цвет `--color-text-meta`, фон none | #686c72 light, #AAAAAA dark (через `--color-text-meta`) | `:31-34` |
| Позиция меты у реакций: bottom 3.375rem при `has-replies` | — | `_message-content.scss:194-208`; `MessageMeta.scss:153-156` |
| Позиция меты у текста: в конце строки; `position: absolute; right 0; bottom 0` | — | `MessageMeta.scss:4-9` |

Меты на медиа: цвет `--message-media-text` (#ffffff light и dark, `_variables.scss`), фон `--message-media-background` #000000b3 при `has-photo` [`_variables.scss` около строк 223-224]. Для `.Message.own .has-solid-background &` цвет = `--color-message-meta-own`.

---

## 4. Хвостик, квитанции, быстрая реакция

- Быстрая реакция (quick-reaction): размер шрифта эмодзи 1.75rem (28px); position absolute, `right: -0.875rem` (-14px), `bottom: -0.5rem` (-8px); `transform: scale(0.7)`; `opacity 0`; transition 0.2s ease-out; `transition-delay: 0.2s`. На ховер scale(1). Для исходящего: `left: -0.75rem` [`Message.scss:105-155`; для own — 226-230].
- Отметка выбора (select-control): top/left 2rem (32px) у файлов, 1.75rem у аудио [`Message.scss:465-475`].
- Удаление: `transform: scale(0.3) translateX(-50%/50%)`, opacity 0, transition `opacity 0.2s ease, transform 0.2s ease-in` [`Message.scss:288-296`].
- Swipe/ответ: `.is-swiped` `translateX(-2.5rem)` (-40px) [`Message.scss:97-99`].
- Выбор сообщения: `--select-message-scale: 0.9` [`Message.scss:53`].

---

## 5. Реакции

Файлы: `components/middle/message/reactions/ReactionButton.module.scss`, `Reactions.scss`.

| Элемент | light | dark | Источник |
|---|---|---|---|
| Контейнер реакций: margin-top / bottom | 0.25rem (4px) / 0.1875rem (3px) | = | `Reactions.scss:8-12` |
| Контейнер: gap между чипами | 0.375rem (6px) | = | `Reactions.scss:6` |
| Чип: высота | 1.875rem (30px) | = | `ReactionButton.module.scss:17` |
| Чип: padding | 0 6px 0 4px | = | `:18` |
| Чип: radius | 1.75rem (28px) | = | `:19` |
| Чип: line-height | 1.75rem (28px) | = | `:22` |
| Чип: gap (иконка/счётчик) | 0.125rem (2px) | = | `:16` |
| Чип: кастом эмодзи размер | 1.25rem (20px) | = | `:5` |
| Фон чипа | `--color-reaction` = accent 10% | rgba(255,255,255,0.1) | `Message.scss:33` / `:39` (`.theme-dark`), `_variables.scss:` `--color-message-reaction` |
| Фон чипа при ховере | `--color-reaction-hover` = accent 30% | rgba(255,255,255,0.2) | `Message.scss:34`, `:40` |
| Фон выбранной реакции (`chosen`) | `--color-reaction-chosen` = accent (через палитру `--accent-color`) | accent 75% | `Message.scss` `.theme-dark` блок ~ строки 240-243 |
| Текст выбранной реакции | `--text-color-reaction-chosen` = `--message-accent-foreground` (исходящий: `--message-background`) | accent-foreground смешивание 75% | `Message.scss:248-249` |
| Текст реакции | `--text-color-reaction` = `--accent-color` | `--message-text` | `Message.scss:40-42` |
| Переход цвета | 150ms (`--message-color-transition-duration` fallback) | = | `ReactionButton.module.scss:31-32` |
| Реакции вне пузыря (`.is-outside`) | фон `--message-service-background`; текст #fff | = | `Reactions.scss:28-37` |
| Реакция выбрана вне пузыря | фон rgba(255,255,255,0.6), текст rgb(62,62,62) | = | `Reactions.scss:38-41` |

---

## 6. Цитата и ответ (reply / embedded)

Файлы: `components/common/embedded/EmbeddedMessage.scss`, `components/middle/composer/ComposerEmbeddedMessage.scss`.

| Элемент | light | dark | Источник |
|---|---|---|---|
| Блок цитаты: радиус | 0.375rem (6px) | = | `EmbeddedMessage.scss:17` |
| Блок: padding-block | 0.1875rem (3px) | = | `:16` |
| Блок: фон | `--accent-background-color` = primary 10% (`--color-primary-tint`) | = | `:23`, `styles/_variables.scss` (`--accent-background-color`) |
| Блок: фон при ховере | `--accent-background-active-color` = primary 25%/0.25 | = | `:31-32`, `_variables.scss` (`--accent-background-active-color`) |
| Блок: font-size | `calc(text-size - 0.125rem)` (14px) | = | `:19` |
| Блок: line-height | 1.125rem (18px) | = | `:20` |
| Блок: ripple | rgba(0,0,0,0.08) | rgba(255,255,255,0.08) | `:6`, `:14` |
| Композер: блок ответа, max-height | 3.125rem (50px) (`max-height` при открытии, transition 150ms ease-out) | = | `ComposerEmbeddedMessage.scss:4-8` |
| Композер: кнопка закрытия, padding | 0.5rem (8px) (`--composer-icon-button-padding`) | = | `ComposerEmbeddedMessage.scss:47` |
| Композер: иконка закрытия | 1.5rem (24px) | = | `ComposerEmbeddedMessage.scss:49` |
| Цитата в пузыре: `has-solid-background` | фон блока `--accent-background-color` (accent tint) | = | `Message.scss` → `EmbeddedMessage` |
| Цитата на сплошном фоне: иконка | `--message-service-background` | = | `EmbeddedMessage.scss:68` |

---

## 7. Композер (поле ввода)

Файлы: `components/common/Composer.scss`, `styles/_composer-primitives.scss`, `styles/_mixins.scss`.

| Элемент | light | dark | Источник |
|---|---|---|---|
| Базовая высота композера `--composer-height` | 3rem (48px) | = | `styles/_composer-primitives.scss:6` |
| Высота кнопки главного действия `--composer-main-button-height` | 2.5rem (40px) | = | `_composer-primitives.scss:19-20` |
| Ширина кнопки главного действия `--composer-main-button-width` | 2.5rem (40px) | = | `_composer-primitives.scss:19` |
| Радиус пилюли `--composer-pill-radius` | 1.5rem (24px) | = | `_composer-primitives.scss:3` |
| Padding пилюли `--composer-pill-padding` | 0.25rem (4px) | = | `_composer-primitives.scss:8` |
| Радиус кнопки-капсулы `--composer-control-radius` | 1.25rem (20px) | = | `_composer-primitives.scss:4` |
| Gap между кнопками `--composer-row-gap` | 0.25rem (4px) | = | `_composer-primitives.scss:9` |
| Gap у главной кнопки `--composer-main-button-gap` | 0.75rem (12px) | = | `Composer.scss:442-445` |
| Размер иконки `--composer-icon-size` | 1.5rem (24px) | = | `_composer-primitives.scss:18` |
| Padding иконочной кнопки | 0.5rem (8px) | = | `_composer-primitives.scss:17` |
| Нижний отступ композера `--composer-bottom-gap` | 1rem (16px); mobile 0.5rem (8px) | = | `_composer-primitives.scss:10-11` |
| Верхний отступ | 0.5rem (8px) | = | `_composer-primitives.scss:14` |
| Минимальный резерв снизу для ленты | `composer-height + bottom-gap` (64px); mobile: + safe-area | = | `_composer-primitives.scss:13`, `:24-27` |
| Фон/стекло пилюли чат-композера | liquid glass (см. раздел 9): `glass-surface($pseudo: after)`, tint `--glass-tint` (72% light, 70% dark) | = | `Composer.scss:438-443`, `styles/_mixins.scss:304-332` |
| Фон композера не-чат (`.composer-wrapper`): радиус | `--border-radius-messages` (15px), нижний правый угол 0, фон `--color-background` | = | `Composer.scss:334-341` |
| Тень композера | `--shadow-footer`: `0 1px 8px 1px rgba(0,0,0,0.12)` | = | `Composer.scss:345`, `_variables.scss` (shadow-footer) |
| Кнопка отправки: тень | `--shadow-footer` | = | `Composer.scss:~108` (`> .Button box-shadow`) |
| Цвет иконки кнопки | `--color-composer-button`: #000000 | #FFFFFF | `_variables.scss:`, `themes.json` `--color-composer-button` |
| Анимация показа кнопки «отправить как» | 0.25s ease-in-out, scale 0 → 1 | = | `Composer.scss:~236` (`show-send-as-button`) |
| Анимация иконок главной кнопки | `grow-icon` 0.4s ease-out, `hide-icon` 0.4s forwards ease-out | = | `Composer.scss:~166-220` |
| Размер шрифта иконки эффекта | 1rem (16px) | = | `Composer.scss:~116` |
| Размер шрифта иконки-кнопки (1.75rem) | 28px (стандарт) | = | `Composer.scss:~579` |
| Фокус | в tt нет отдельного фокус-кольца в композере (фон и тень не меняются) | — | поиск `:focus` в `Composer.scss` — не выявлено |
| Высота поля растёт | transition 100ms (`--composer-input-grow-duration`) | = | `_composer-primitives.scss:15` |

---

## 8. Кнопка «вниз» (ScrollDownButton)

Файл: `components/middle/ScrollDownButton.module.scss`.

| Элемент | light | dark | Источник |
|---|---|---|---|
| Контейнер: margin-top от предыдущего элемента | 0.5rem (8px); mobile 1rem (16px) | = | `:9-14` |
| Контейнер: transition | opacity 0.2s ease | = | `:6` |
| Кнопка: фон | glass-fill: `color-mix(var(--color-background) var(--glass-tint), transparent)` + `backdrop-filter: blur(1.25rem) saturate(180%)` + тень `--shadow-glass` | = (tint 70%) | `:18-20` + `_mixins.scss:360-366` |
| Кнопка: цвет иконки | `--color-composer-button` #000000 | #FFFFFF | `:17` |
| Кнопка: mobile размер | 2.875rem (46px) | = | `:38-39` |
| Иконка | 1.75rem (28px) | = | `:45-47` |
| Бейдж непрочитанных: min-width / height | 1.5rem (24px) / 1.5rem | = | `:58-60` |
| Бейдж: позиция | top -0.3125rem (-5px), right -0.3125rem (-5px); mobile top -0.6875rem (-11px) | = | `:52-54`, `:66-67` |
| Бейдж: радиус | 0.75rem (12px) | = | `:63` |
| Бейдж: кольцо | 1px solid color-mix(background, glass-tint) | = | `:61-62` |
| Бейдж: фон | `--color-active` #00C73E | #8774E1 (`--color-active` dark) | `:68-69`, `themes.json` `--color-active` |
| Бейдж: шрифт | 0.875rem (14px), weight medium, line-height 1.5rem | = | `:71-73` |

Дата-разделитель и кнопка вниз используют одинаковую glass-подложку, поэтому менять их надо вместе.

---

## 9. Стекло (liquid glass) — общие токены

Файлы: `styles/_variables.scss`, `styles/_mixins.scss`.

| Токен | light | dark | Источник |
|---|---|---|---|
| `--glass-tint` (доля цвета поверхности в стекле) | 72% | 70% | `_variables.scss` блок `:root` (--glass-tint: 72%), `&.theme-dark` (70%) |
| `--glass-tint` без стекла (`body.no-glass-effect`, unsupported blur) | 100% | 100% | `_variables.scss` блок `body.no-glass-effect` |
| `--glass-filter` | `blur(1.25rem) saturate(180%)` (blur 20px) | = | `_mixins.scss:281` |
| Без стекла: filter | none; `blur(10px)` для меню | = | `_mixins.scss` `glass-menu($plain-filter: blur(10px))` |
| `--shadow-glass` | `0 0.25rem 1.25rem -0.25rem rgba(0,0,0,0.16), 0 0 0 1px rgba(0,0,0,0.03)` | = | `_variables.scss` `:root` |
| `--shadow-glass-light` (блик) | собирается из `--color-glass-highlight` (rgba(255,255,255,0.85)), `--color-glass-reflection` (0.55), `--color-glass-rim` (0.2) с силой `--glass-light-strength` 100% | strength 0% в dark-стеклах | `_variables.scss` `:root`; `_mixins.scss:258-275` |
| Верхняя кромка accent-кнопки | inset 0 1px 0 rgba(255,255,255,0.25) | = | `_mixins.scss:~368` (`$glass-accent-edge`) |
| Меню (`glass-menu`) фон | `--color-background-compact-menu`: #FFFFFFBB | #212121DD | `themes.json` |
| Тёмное стекло (`glass-surface-dark`) | фон #212121, tint = glass-tint*2.5-150% | = | `_mixins.scss:341-357` |
| `--shadow-footer` | 0 1px 8px 1px rgba(0,0,0,0.12) | = | `_variables.scss` |
| `--shadow-island` | 0 1px 4px 0 #0000000D | = | `_variables.scss` |

Слои стекла: `::before` (или `::after`) с `backdrop-filter: var(--glass-filter)`, `border-radius: inherit`, `corner-shape: inherit`, `z-index: -1`, фон `color-mix(color tint, transparent)`.

---

## 10. Шапка чата (MiddleHeader)

Файлы: `components/middle/MiddleHeader.scss`.

| Элемент | light | dark | Источник |
|---|---|---|---|
| Высота `--middle-header-height` | 3rem (48px) | = | `styles/_variables.scss` (`--middle-header-height`) |
| Ширина | calc(100% - 2×`--middle-panel-inline-padding`), `--middle-panel-inline-padding` = 1rem (16px); mobile 0.5rem (8px) | = | `MiddleHeader.scss:16-17`; `_variables.scss` (@media ≤600px) |
| Отступ сверху | `--middle-panel-inline-padding` (16px) | = | `:19` |
| Padding | 0.25rem (4px) вертикально, `max(0.25rem, safe-area)` по бокам | = | `:20-23` |
| Радиус | 2rem (32px) — капсула | = | `:24` |
| Фон | glass-surface: `--color-background` с tint `--glass-tint`, тень `--shadow-glass` | = | `:26` + `_mixins.scss:304-332` |
| Заголовок h3: font-size | 1.125rem (18px), weight `--font-weight-medium`, line-height 1.5rem (24px) | = | `:168-171` |
| iOS/macOS заголовок | 1.0625rem (17px), weight semibold | = | `:176-177` |
| Бейдж (непрочитанные/муты): высота 1rem, padding 0 6px, радиус 0.625rem, шрифт 0.75rem, line-height 1rem | — | `:107-113` |
| Фон бейджа | `--color-badge-muted` (`--color-list-icon` #ABAFB1) | `--color-gray` #717579 | `:117`, `_variables.scss` `.theme-dark` |
| Прозрачность при поиске | glass и тень фейдятся, `box-shadow: none` | = | `:35-45` |
| Без стекла | радиус 2rem, фон `--color-background` | = | `:144-146` |

---

## 11. Дата-разделитель и служебные сообщения

Файлы: `components/middle/MessageList.scss`, `components/middle/message/Message.scss`.

| Элемент | light | dark | Источник |
|---|---|---|---|
| Sticky-дата: высота строки (переменная) | `calc(1.25 * (text-size - 0.0625rem) + 0.375rem)` (≈ 26px) | = | `MessageList.scss:35` |
| iOS/macOS: высота sticky-даты | `calc(text-size + 0.46875rem)` (≈ 23.5px) | = | `MessageList.scss:55` |
| Внешний margin | margin 1rem (16px) сверху и снизу | = | `MessageList.scss:402-403` |
| Текст внутри (span): padding | 0.1875rem (3px) 0.5rem (8px) | = | `MessageList.scss:391-393` |
| Шрифт | `calc(text-size - 0.0625rem)` (15px), line-height 1.25, weight medium | = | `MessageList.scss:357-359`, `:389` |
| Капсула: фон | `--action-message-bg` (#00000040 light, #00000080 dark, или цвет обоев) | = | `MessageList.scss:364-369` |
| Капсула: радиус | `--border-radius-messages` (15px) | = | `MessageList.scss:360` |
| Капсула: цвет текста | #ffffff | = | `MessageList.scss:361` |
| Капсула iOS: line-height | `calc(text-size + 0.09375rem)` | = | `MessageList.scss:373-375` |
| Sticky-дата: скрытие при остановке | opacity → 0 при `.stuck` и не скролле | = | `MessageList.scss:409-411` |
| Sticky-дата: transition | opacity 0.3s ease | = | `MessageList.scss:407` |
| Служебная запись (ActionMessage) | то же, что дата: капсула с `--action-message-bg` | = | `MessageList.scss:349-384` |
| Story-mention капсула | max-width 9.625rem (154px), padding 0.75rem 0.5rem, радиус 15px | = | `Message.scss:316-318` |

---

## 12. Обои (Wallpaper)

Файлы: `components/common/Wallpaper.tsx`, `styles/_patternBackground.module.scss`, `util/wallpaper/index.ts`, `hooks/useChatBackground.ts`.

| Элемент | light | dark | Источник |
|---|---|---|---|
| Фон (базовый) | `--theme-background-color` (от палитры) | = | `_patternBackground.module.scss:62` |
| Градиент по умолчанию (4 цвета) | #bdcd8c, #8eba89, #83b28f, #c5d3b0 | #4f5bd5, #962fbf, #dd6cb9, #fec496 | `util/wallpaper/index.ts:66-78` |
| Цвет паттерна по умолчанию | #4A8E3A8C (альфа 55%) | #48576166 (альфа 40%) | `util/wallpaper/index.ts:16-17` |
| Интенсивность паттерна по умолчанию | 50 → `--pattern-intensity` 0.5 | -50 → 0.5 + тёмная подложка | `util/wallpaper/index.ts:15`, `:71`, `:77`; `hooks/useChatBackground.ts:207` |
| Затемнение паттерна (`--pattern-dimming`) | по умолчанию отсутствует; при `isDimmedPattern` = `1 - intensity/100` | чёрный слой `opacity: var(--pattern-dimming)` | `util/wallpaper/index.ts:121`; `_patternBackground.module.scss:195-196` |
| Переход обоев | 0.3s cubic-bezier(0.37, 0, 0.63, 1) (фон, паттерн, градиент) | = | `_patternBackground.module.scss:1-2`, `:88`, `:175-180` |
| Сплошной фон сервисного пузыря | #00000040 | #00000080 | `util/wallpaper/index.ts:27-28` |
| Кастомное изображение: blur | filter: blur(12px) (при `.blurred`) | = | `_patternBackground.module.scss:95-96` |
| Кастомное изображение: масштаб | scale(1.1) | = | `_patternBackground.module.scss:83` |
| Размер фона | cover, center | = | `_patternBackground.module.scss:73-75` |
| Ширина рамки обоев при открытой правой колонке | calc(100% - `--right-column-width`) | = | `_patternBackground.module.scss:33-45` (через `.chatWallpaperFrame`) |

---

## 13. Анимации и переходы

| Переменная / место | Значение (default) | iOS / Android | Источник |
|---|---|---|---|
| `--layer-transition` | 300ms cubic-bezier(0.33, 1, 0.68, 1) | 650ms cubic-bezier(0.22, 1, 0.36, 1) (ветка с 650ms) | `styles/_variables.scss:397`, `:419` |
| `--layer-transition-behind` | 300ms cubic-bezier(0.33, 1, 0.68, 1) | 650ms cubic-bezier(0.33, 1, 0.68, 1) | `_variables.scss:398`, `:420` |
| `--slide-transition` | 300ms cubic-bezier(0.25, 1, 0.5, 1) | iOS 450ms cubic-bezier(0.25, 1, 0.5, 1); Android 350ms cubic-bezier(0.16, 1, 0.3, 1) | `_variables.scss:399`, `:421`, `:425` |
| `--select-transition` | 200ms ease-out | = | `_variables.scss:402` |
| `--composer-embedded-message-duration` | 150ms | = | `_composer-primitives.scss:12` |
| `--composer-input-grow-duration` | 100ms | = | `_composer-primitives.scss:15` |
| `--message-color-transition-duration` (fallback) | 150ms | = | `ReactionButton.module.scss:31`, `EmbeddedMessage.scss:25` |
| Быстрая реакция: transform/opacity | 0.2s ease-out, задержка 0.2s | = | `Message.scss:122-123` |
| Удаление сообщения | opacity 0.2s ease, transform 0.2s ease-in | = | `Message.scss:294` |
| Шапка: тень | box-shadow 200ms ease-in-out | = | `MiddleHeader.scss:32` |
| Кнопка «вниз»: прозрачность | opacity 0.2s ease | = | `ScrollDownButton.module.scss:6` |
| Sticky-дата: прозрачность | opacity 0.3s ease | = | `MessageList.scss:407` |
| Список сообщений: нижний transition | bottom 150ms ease-out | = | `MessageList.scss:46-47` |
| Отправка: появление кнопки «отправить как» | 0.25s ease-in-out, scale(0) → 1 | = | `Composer.scss:~236` |
| Иконки главной кнопки | grow-icon 0.4s ease-out; hide-icon 0.4s forwards ease-out | = | `Composer.scss:~166-220` |
| Загрузка текста (shimmer) | 1.5s linear infinite | = | `_message-content.scss:131` |
| AI-переписывание: sheen | 1.9s linear infinite | = | `Composer.scss:~45-68` |
| Элементы без анимации | `body.no-page-transitions` → transition: none | = | `Message.scss:` (несколько) |

---

## 14. Радиусы, тени, углы (сводка)

- Пузыри, реакции, цитаты, даты: обычные `border-radius` (не squircle).
- `corner-shape: squircle` используется в аватарах, медиа, острове, модалках (`common/Avatar.scss:185`, `common/Media.scss:62-80`, `gili/layout/Island.module.scss:9`), но в `components/middle/message/` — нет.
- Композер и кнопка «вниз»: `corner-shape: inherit` только в слоях стекла (`_mixins.scss:~326`).
- Тень пузыря: `has-shadow` → `0 1px 2px var(--color-default-shadow)` (`_message-content.scss:~517`); `--color-default-shadow`: #72727240 light, #1010109c dark (`themes.json`).

---

## Что применить в ките

1. Радиусы пузыря: `--tnui-bubble-radius: 15px`, `--tnui-bubble-radius-tail-side: 6px` (углы группы), хвостик 9×18px, bottom -1px.
2. Пузырь: padding `5px 8px 6px` (iOS bottom 7px), line-height 1.3125, max-width входящий 464px, исходящий 480px, ≥1921px 30vw.
3. Отступы между сообщениями: 6px обычный, 10px последний в группе (mobile 7px), входящий отступ-аватар 40px (mobile 46px).
4. Цвета пузырей: вход light #ffffff / dark #212121 (night #1d1d1d); исход light #E1FFC7 / dark #766AC8. Текст #000 / #FFF. Мета light #404040 / dark #AAAAAA. Галочки light #4FAE4E / dark #FFF.
5. Капсула меты: 20px высота, radius 10px, фон rgba(153,153,153,0.6), шрифт 12px; на медиа 18px, rgba(0,0,0,0.2).
6. Реакции: чип 30px высота, radius 28px, padding 0 6px 0 4px, gap 2px, фон accent 10% (hover 30%); dark rgba(255,255,255,0.1)/0.2; контейнер gap 6px, margin 4px 0 3px.
7. Цитата: radius 6px, padding 3px, фон accent 10%, шрифт text-size − 2px, line-height 18px.
8. Композер: пилюля radius 24px, padding 4px, высота 48px, кнопка 40px radius 20px, gap 4px, отступ до кнопки 12px, нижний gap 16px (mobile 8px), стекло tint 72%/70%.
9. Стекло (общий токен): blur(20px) saturate(180%); shadow `0 4px 20px -4px rgba(0,0,0,.16), 0 0 0 1px rgba(0,0,0,.03)`; no-glass fallback tint 100%, filter none.
10. Шапка: высота 48px, отступ 16px (mobile 8px), радиус 32px, стекло; заголовок 18px/24px weight 500, iOS 17px/600.
11. Дата-разделитель: отступ 16px сверху и снизу, шрифт 15px, padding 3px 8px, radius 15px, фон #00000040 (dark #00000080), белый текст.
12. Кнопка «вниз»: стекло, иконка 28px, бейдж 24px min-width, radius 12px, позиция −5px/−5px, фон #00C73E (dark #8774E1), margin-top 8px (mobile 16px).
13. Анимации: layer 300ms (0.33,1,0.68,1); slide 300ms (0.25,1,0.5,1); select 200ms ease-out; color 150ms; стандартный fade 0.2s ease.
14. Обои: дефолт light градиент #bdcd8c/#8eba89/#83b28f/#c5d3b0 с паттерном #4A8E3A8C при интенсивности 0.5; dark #4f5bd5/#962fbf/#dd6cb9/#fec496 с паттерном #48576166; переход обоев 0.3s cubic-bezier(0.37,0,0.63,1).
15. Не переносить: tt использует `--message-*` переменные, которые строятся из палитры темы (`util/theme.ts`). Для кита достаточно токенов из пункта 4 и правила «вычислять incoming/outgoing из accent».
