# Telegram Web A: денежная зона (Stars, Gifts, Premium, Payment) — дизайн-метрики

Источник: локальный клон telegram-tt (только чтение). Значения разрешены из SCSS-переменных и миксинов (`src/styles/_variables.scss`, `_mixins.scss`, `src/components/ui/Button.scss`, `src/styles/index.scss`). Код не копировался; указаны только значения и короткие описания.

Обозначения: `light` — значение в светлой теме, `dark` — в тёмной (указывается только при отличии). Пути относительны к `src/`. `rem` = 16px.

## 1. Токены (источник истины)

| Токен | light | dark | Источник |
|---|---|---|---|
| `--color-primary` | #3390ec | то же (dark не переопределён в найденных строках) | `styles/_variables.scss:23`, `:121` |
| `--color-success` | #00c73e | rgb(0,199,62) | `_variables.scss:131`, `styles/index.scss:562` |
| `--color-error` | #e53935 | — | `_variables.scss:33`, `:141` |
| `--color-background` | #ffffff | rgb(33,33,33) | `_variables.scss:70`, `index.scss:531` |
| `--color-background-secondary` | #f4f4f5 | rgb(15,15,15) | `_variables.scss:78`, `index.scss:536` |
| `--color-background-secondary-accent` | — | rgb(25,25,25) | `index.scss:537` |
| `--color-chat-hover` | #f4f4f5 | rgb(44,44,44) | `_variables.scss:54`, `:237`; `index.scss:541` |
| `--color-text-secondary` | #707579 | rgb(170,170,170) | `_variables.scss:45`, `:91`; `index.scss:548` |
| `--color-borders` | #dadce0 | rgb(48,48,48) | `_variables.scss:49`, `:101`; `index.scss:552` |
| `--color-background-menu-separator` | #0000001a | rgba(255,255,255,0.102) | `_variables.scss:73`; `index.scss:534` |
| `--color-light-shadow` | #7272722b | — | `_variables.scss:251` |
| `--color-primary-opacity` | rgba(primary,0.2) | — | `_variables.scss:126` |
| `--color-primary-opacity-hover` | rgba(primary,0.25) | — | `_variables.scss:127` |
| `--color-interactive-element-rest` | rgba(text-secondary,0.12) | — | `index.scss:595` |
| `--color-interactive-element-hover` | rgba(text-secondary,0.08) | — | `index.scss:602` |
| `--color-negative-progress` | #CE4C47 | — | `_variables.scss:279` |
| `--color-stars` | #FFAA00 | — | `_variables.scss:267` |
| `--stars-gradient` | linear-gradient(90deg, #FFAA00 0%, #FFCD3A 100%) | то же | `_variables.scss:265` |
| `--premium-gradient` | linear-gradient(84.4deg, #6C93FF -4.85%, #976FFF 51.72%, #DF69D1 110.7%) | то же | `_variables.scss:393` |
| `--premium-gradient` (внутри Button) | linear-gradient(88.39deg, #6c93ff -2.56%, #976fff 51.27%, #df69d1 107.39%) | то же | `components/ui/Button.scss:29` |
| `--premium-feature-background` (PremiumMain) | linear-gradient(65.85deg, #6C93FF -0.24%, #976FFF 53.99%, #DF69D1 110.53%) | то же | `components/main/premium/PremiumMainModal.module.scss:4` |
| `--color-gift-uncommon` / `-bg` | #40A920 / rgba(64,169,32,0.15) | то же | `_variables.scss:270-271` |
| `--color-gift-rare` / `-bg` | #11AABE / rgba(17,170,190,0.15) | то же | `_variables.scss:272-273` |
| `--color-gift-epic` / `-bg` | #955CDB / rgba(149,92,219,0.15) | то же | `_variables.scss:274-275` |
| `--color-gift-legendary` / `-bg` | #BF7600 / rgba(191,118,0,0.15) | то же | `_variables.scss:276-277` |
| `--shadow-chat-list-panel` | 0 1px 8px 0 rgba(0,0,0,0.1) | (отдельно сброшен в dark-блоке) | `_variables.scss:293` |
| `--border-radius-default` | 1rem | то же | `_variables.scss:307` |
| `--border-radius-default-small` | 0.625rem | то же | `_variables.scss:308` |
| `--border-radius-messages-small` | 0.375rem (`index.scss:95` переопределяет на 0.5rem) | — | `_variables.scss:311`, `index.scss:95` |
| `--border-radius-button` | 1.75rem | то же | `_variables.scss` (блок :root) |
| `--border-radius-modal` | 2rem | то же | `_variables.scss` (блок :root) |
| `--font-weight-medium` | 500 | то же | `_variables.scss:413` |
| `--font-weight-semibold` | 500 (дефолт Roboto) / 600 (альт.) | — | `styles/index.scss:23`, `:78` |
| `--glass-tint` | 72% | 70% (dark-блок) | `_variables.scss` (блок :root) / dark-блок |
| `$glass-filter` | blur(1.25rem) saturate(180%) | то же | `styles/_mixins.scss:281` |
| `--shadow-glass` | — | 0 0.25rem 1.25rem -0.25rem rgba(0,0,0,0.48) | `_mixins.scss` (glass-light-dark) |
| `--color-glass-highlight` / `-reflection` / `-rim` | rgba(255,255,255,0.85) / 0.55 | 0.1 / 0.05 / 0.03 | `_variables.scss` (:root), `_mixins.scss` (glass-light-dark) |

Примечание: для тёмной темы `--color-primary` и текстовые токены берутся из блока `&.theme-dark` (`_variables.scss:428`) и `index.scss:531-602`; конкретный переопределённый primary в dark не выписан (не найден в просмотренных строках).

## 2. Шрифт и размеры баланса

Элемент: баланс TON/Stars в шапке (`modals/stars/StarsBalanceModal.module.scss`).

| Элемент | Свойство | Значение | Источник |
|---|---|---|---|
| Заголовок модалки (свёрнутый) | font-size / weight / scale | 1.5rem / var(--font-weight-medium) / transform scale(0.75) | `StarsBalanceModal.module.scss` `.headerTitle` |
| Hero-заголовок | transform | scale(calc(1 - 0.25 * var(--hero-title-progress))) | `.heroTitle` |
| Балансный блок | font-size / weight | 1.75rem (28px) / 500, center | `.tonBalance` |
| Иконка баланса | margin-right | 0.25rem | `.tonIconBalance` |
| Баланс в USD/фиат | font-size / colour | 1rem / text-secondary | `.tonInUsd` |
| Блок баланса (остров) | padding | 1rem | `.tonBalanceIsland` |
| Баланс в мини-блоке | flex / align | column, align flex-end, line-height 1 | `.balanceInfo` |
| Вторая строка баланса | font-size / gap / line-height | (наследует), gap 0.25rem, lh 1.5, weight 500 | `.balanceBottom` |
| Мелкий текст | font-size | 0.875rem | `.smallerText` |
| Иконка большой звезды/TON | font-size / padding | 5rem, padding 1.5rem top / 1rem bottom, colour primary | `.tonIconLogo` |
| Кнопка «+» рядом со звёздами | size / opacity | 1rem круг, hover/active opacity 0.75 | `.addStarsButton` |
| Иконка «+» | font-size | 0.75rem | `.addStarsIcon` |
| Аватар-звезда в платеже | font-size / position | 2rem, right -1rem, bottom 0, outline 1px bg | `.avatarStar` |
| Бейдж суммы | background | var(--stars-gradient) | `.amountBadge` |
| Описание | margin / align | margin 1rem 0.5rem 0; center, text-wrap balance, lh 1.375 | `.description` |

Dark: шрифт и размеры одинаковы; меняется только фон/границы (`.tabList` в dark получает `border: 1px solid var(--color-borders)` и `box-shadow: none`).

## 3. Иконка звезды (`common/icons/StarIcon.tsx`, `StarIcon.module.scss`)

Три типа (`type`): `regular`, `gold`, `premium`.

| Тип | Рендер | Значения | Источник |
|---|---|---|---|
| regular | SVG path 14x15, fill `var(--color-fill)` (по умолчанию `var(--color-primary)`) | viewBox 0 0 14 15 | `StarIcon.tsx` (RegularStarIcon, ~стр.163) |
| premium | SVG path, fill = linearGradient `#6B93FF` → `#976FFF` (0.44) → `#E46ACE` (1); userSpaceOnUse | 14x15 | `StarIcon.tsx:148-156` |
| gold (vector) | 3 слоя linearGradient: `#FFF0C2→#FFEBBA`; `#FFD147→#FFB526`; `#E58F0D→#EB7814` | 20x20 viewBox | `StarIcon.tsx:105-137` |
| gold (растр) | `star.webp` `<img>` 100% | — | `StarIcon.tsx` (GoldStarIcon, asVector=false) |

Размеры класса: `.root` 1rem × 1rem, lh 1, flex-shrink 0 (`StarIcon.module.scss`, строки 1-9); `.middle` 1.25rem; `.big` 1.5rem (font-size 1rem !important); `.adaptive` 1em. `.clickable` → cursor pointer.

Обводка на аватаре/превью: `mixins.filter-outline(1px, var(--color-background))` (`_mixins.scss:23`) — контур цветом фона, чтобы звезда отделялась от аватара.

## 4. Градиенты и кнопки

Кнопка `Button` (`components/ui/Button.scss`):
- База: высота 3rem, padding 0.5rem, radius `--border-radius-button` (1.75rem), font-weight 500, uppercase, lh 1.2, transition bg/colour 0.2s (`:14-45` — базовый класс `.Button`).
- `.primary`: bg `--color-primary`, text `--color-primary-foreground`; active bg `--color-primary-shade`; no-ripple `--color-primary-shade-darker`; ripple rgba(0,0,0,0.08).
- `.stars` (Button.scss:245): bg `#ffb727`, text white; active `#ffb727cc`; no-ripple `#ffb727`; в dark (`.theme-dark &`) bg `#cf8920`.
- `.premium` (Button.scss:419): `background: var(--premium-gradient)` (88.39deg градиент).
- `.bluredStarsBadge` (Button.scss:258): bg rgba(0,0,0,0.2) !important, backdrop-filter blur(50px), text white.
- `.transparentBlured` (Button.scss): bg rgba(255,255,255,0.1), active rgba(255,255,255,0.2), backdrop blur(0.5rem).
- `.smaller`: height 2.5rem, padding 0.3125rem.
- `.disabled`: opacity 0.5.
- Shine/skeleton-волна (`Button.scss:400-415`): `linear-gradient(to right, transparent 0%, var(--color-skeleton-foreground) 50%, transparent 100%)`, `animation: wave 2s cubic-bezier(0.4,0,0.6,1) infinite`, keyframes translateX(-100%) → 100% (50%) → 100%. Это и есть «shine»-блик; на премиум-кнопке не отдельный класс.

Премиум-кнопка на модалке (`PremiumMainModal.module.scss`): `.button` height 3rem, font-size 1rem, weight 600.

Бейджи/градиенты: `PremiumProgress` floating badge — bg `$progress-color: #7e85ff` (`PremiumProgress.module.scss:2`), `.primary` — bg `--color-primary`; positive layer — `--premium-gradient`, `background-size: calc(1/progress*100%) 100%`.

## 5. Карточки (баланс/списки/тарифы/подарки)

| Элемент | Свойство | Значение | Источник |
|---|---|---|---|
| Строка транзакции | padding / radius / gap | 0.5rem 0.75rem 0.4375rem 0.5rem; radius 0.5rem; gap 0.75rem | `modals/stars/transaction/StarsTransactionItem.module.scss` `.root` |
| Строка транзакции hover | bg | var(--color-chat-hover), transition 0.25s ease-out | `.root:hover` |
| Заголовок транзакции | size / weight / lh | 1rem / 600 / 1.3125rem | `.title` |
| Описание/дата | size / lh | 0.875rem / 1.25rem; дата colour text-secondary | `.description`, `.date` |
| Сумма + / − | colour | success #00c73e / error #e53935 | `.positive`, `.negative` |
| Превью | size | 2.625rem × 2.625rem | `.preview` |
| Подписка-звезда на превью | outline | filter-outline 1px bg | `.subscriptionStar` |
| Строка подписки | идентично транзакции | padding 0.5rem 0.75rem 0.4375rem 0.5rem | `modals/stars/subscription/StarsSubscriptionItem.module.scss` |
| Опция пополнения (сетка 2 колонки) | bg / radius / padding | bg `--color-background-secondary`, hover/active `--color-background-secondary-accent`; radius 0.625rem; padding 1rem; gap 0.125rem | `modals/stars/StarTopupOptionList.module.scss` `.option` |
| Сумма в опции | font | 1.5rem / 500; ≤450px → 1rem | `.optionTop` |
| Подпись опции | font / colour | 0.875rem / text-secondary | `.optionBottom` |
| Стек звёзд в опции | size / outline | grid-auto-columns 0.4375rem; filter-outline 0.0625rem | `.stackedStars`, `.stackedStar` |
| Тариф (Premium) | bg / shadow | bg `--color-background`; box-shadow 0 0 0 0.0625rem `--color-borders-input`; active 0 0 0 0.125rem `--color-primary`; padding-inline 4.5rem 1rem | `components/main/premium/PremiumSubscriptionOption.module.scss` `.wrapper`, `.active` |
| Радио-кружок тарифа | size / border | 1.25rem; border 2px `--color-borders-input`; внутренняя точка 0.625rem primary | `.content::before/::after` |
| Скидка-бейдж | bg / radius / colour | bg primary, colour white, radius `--border-radius-default-small`, padding 0 0.5rem | `.discount` |
| Цена/период | size / colour | 0.875rem; text-secondary | `.perMonth`, `.amount` |
| Подарок (сетка) | bg / radius / padding | bg `--color-background-secondary` (dark: rgb(33,33,33)); radius 0.625rem; padding 0.625rem (starGift: 0.875rem, pb 0.625rem) | `modals/gift/GiftItem.module.scss` `.container`, `.starGift` |
| Подарок hover-оверлей | bg / opacity | `--color-hover-overlay`, 0 → 1 за 0.15s | `GiftItem.module.scss` `::before` |
| Подарок цена (звёзды) | font / colour | 0.75rem / `--color-stars` | `.starsPriceBlock` |
| Аукцион / premium-only контур | outline | 0.125rem solid #D18D21, offset -0.125rem | `GiftItem.module.scss` `.auction, .premiumRequired` |
| Замок | font / opacity | 1.375rem, text-secondary, opacity 0.5 | `.lockIcon` |
| Сохранённый подарок (SavedGift) | bg / radius / padding | bg `--color-island` → fallback `--color-background`; radius 0.625rem; padding 0.625rem (top 0.875rem); gap 0.5rem | `common/gift/SavedGift.module.scss` `.root` |
| Ценник на подарке | size / weight / bg / blur | height 1.5rem, font 0.6875rem / 600, bg `--color-light-shadow`, backdrop blur(0.5rem) | `SavedGift.module.scss` `.priceBadge` |
| Скрытый подарок (замок) | size / bg / blur | 2rem круг, font 1.25rem, white, bg light-shadow, blur 0.5rem | `.hiddenGift` |
| Лента редкости | pos / font | top -0.125rem right -0.125rem; font 0.625rem / 500 white | `common/gift/GiftRibbon.module.scss` |
| Значок редкости (rare/epic…) | colour | text = `--color-gift-<rarity>`, bg = `--color-gift-<rarity>-bg`; `inverted` = белый текст на цвете | `common/GiftRarityBadge.module.scss` |
| Эффект свечения подарка | pseudo | radial-gradient(circle closest-side, var(--glow-color) 0%, transparent 100%), inset -25% | `common/gift/GiftEffectWrapper.module.scss` |
| Подпись подарка (пузырь) | bg / radius / padding | bg #ffffff28; radius 1rem 1rem 1rem 0; padding 0.25rem 0.625rem; font 0.875rem; colour white | `common/gift/GiftCaption.module.scss` |
| Хвост пузыря | size | 0.4375rem × 0.8125rem; mask-image svg | `GiftCaption.module.scss` `.tail` |
| Прогресс Premium (трек) | height / radius / bg | 2rem; radius 0.625rem; bg `--color-background-menu-separator` | `common/PremiumProgress.module.scss` `.root` |
| Прогресс: текст слева/справа | padding / weight | 0.75rem от края, weight 500 | `.left`, `.right` |
| Плавающий бейдж | height / radius / padding | 2rem; radius 1rem; padding 0.25rem 0.75rem; bg #7e85ff (primary в `.primary`); text white | `.floating-badge` |
| Плавающий бейдж (контейнер) | height / radius | 2.6875rem; radius 0.5rem | `.floating-badge-wrapper` |
| Значение бейджа | font | 16px / 500 | `.floating-badge-value` |
| Иконка бейджа | margin / size | margin-right 0.25rem; font 1.25rem | `.floating-badge-icon` |
| Отрицательный слой прогресса | bg | `--color-negative-progress` (#CE4C47) | `.negativeLayer` |
| Позитивный слой прогресса | bg | `--premium-gradient` (фон-size scaled) | `.positiveLayer` |
| Таблица/модалка подарка-«шапка» | — | `.header` 3.5rem, padding 0.5rem | `components/main/premium/PremiumMainModal.module.scss` `.header` |
| Заголовок Premium | font / weight | 1.5rem / 500, center; в шапке 1.25rem / 500 | `.header-text`, `.premium-header-text` |
| Описание | font / colour | 0.875rem; text-secondary; margin 0.5rem | `.footer-text` |
| Фича Premium (строка) | padding / gap | 0.5rem; text margin-inline-start 1.75rem | `components/main/premium/PremiumFeatureItem.module.scss` |
| Иконка фичи | size / radius | min-width 2rem, height 2rem, margin-left 1rem; radius 0.625rem; bg `--item-color` | `PremiumFeatureItem.module.scss` `.icon` |
| Иконка фичи (font) | size | 2rem, colour `--item-color` | `.font-icon` |
| Чек-аут (товар) | picture | max-width 8rem; radius 0.5rem; title 1.125rem / lh 1.25; desc 0.8125rem / lh 1.125rem | `components/payment/Checkout.module.scss` |
| Строка счёта | font | 1rem / 400 (title, capitalize) и 0.875rem (data) | `.checkout-info-item-info` |
| Чаевые (чип) | size / radius / bg | min-width 5rem, height 2.5rem, padding 0 0.75rem, radius 1.375rem; bg `--color-primary-opacity`; hover `--color-primary-opacity-hover`; active bg primary, text white; transition 200ms | `Checkout.module.scss` `.tipsItem` |
| Платёжный провайдер | size / radius | 1.5rem круг | `.provider` |

## 6. Табы

| Элемент | Свойство | Значение | Источник |
|---|---|---|---|
| Контейнер табов | gap / padding / font | gap `--tab-gap-size` (0.25rem), padding-inline 0.5rem, font 0.9375rem / 500 | `common/AnimatedTabList.module.scss` |
| Цвет неактивного таба | colour | text-secondary; opacity 0 → 1 (`.isVisible`), 150ms | `.container` |
| Маска краёв | mask | linear-gradient (0.5rem fade) | `.container` |
| Активный индикатор (clip-path) | colour / bg | colour primary; bg `--color-interactive-element-hover`; transition `--slide-transition` (300ms cubic-bezier(0.25,1,0.5,1)) | `.clipPathContainer` |
| Табы баланса (sticky) | top / z | top `--modal-header-height`, z 2; тень `--shadow-chat-list-panel` | `modals/stars/StarsBalanceModal.module.scss` `.tabs`, `.tabList` |

## 7. Анимации

| Что | Длительность / easing | Keyframes | Источник |
|---|---|---|---|
| Строка транзакции появление | 0.2s ease-out | opacity 0 → 1 | `StarsBalanceModal.module.scss` `.transactionItem` (~361-369) |
| Фото платного медиа | 0.2s ease-in-out | fadeIn | `modals/stars/transaction/PaidMediaThumb.module.scss:85-88` |
| Hover строки | 0.25s ease-out background-color | — | `StarsTransactionItem.module.scss` `.root` |
| Опция пополнения hover | 0.25s ease-out | — | `StarTopupOptionList.module.scss` `.option` |
| Снятие (withdraw) раскрытие | grid-template-rows var(--slide-transition) с задержкой 0.3s; opacity 0.15s ease | — | `StarsBalanceModal.module.scss` `.withdrawReveal(Open)` |
| Заголовок/hero scroll | transform/opacity | — | `StarsBalanceModal.module.scss` `.heroTitle`, `.headerTitle` |
| Premium-бейдж появление | 0.5s ease, slide-in | slide-in: translate(-50%,-20px) → (shift-x*100%-50%, -20px) | `common/PremiumProgress.module.scss:36-40` |
| Premium-бейдж «качание» | 0.5s ease-in-out | rotate-in: 0 → calc(-20deg*progress) → 0 | `PremiumProgress.module.scss:57-63` |
| Premium-прогресс ширина | width 0.2s / 0.25s ease; bg-size 0.3s ease; позиция 0.3s | — | `PremiumProgress.module.scss` |
| Счётчик (цифры) | 200ms ease-out | character-appear / character-disappear | `common/AnimatedCounter.module.scss` |
| Блёстки (sparkles) | 5s infinite (animation-delay по символу) | sparkle: 0% translate(0,0) op0 → 15% op1 → 100% translate(shift) op0 | `common/Sparkles.module.scss:31,51-61` |
| Блик скелетона/кнопки | 2s cubic-bezier(0.4,0,0.6,1) infinite | wave: translateX(-100%) → 100% | `components/ui/Button.scss:400-415` |
| Ползунок стикеров Premium | 0.25s cubic-bezier(0.5,0.45,0.28,1.4) transform; 0.25s ease-in-out opacity | — | `main/premium/previews/PremiumFeaturePreviewStickers.module.scss:19` |
| Крафт: появление контента | 0.25s ease-out 0.25s both (и 0.2s ease-out 0.2s) | fadeInContent | `modals/gift/craft/GiftCraftModal.module.scss:161,194,197` |
| Крафт: смена атрибута | 250ms ease-out | craftAttributeFadeIn/Out | `GiftCraftModal.module.scss:701-723` |
| Радиальный прогресс | stroke-dashoffset 0.3s ease | — | `modals/gift/craft/RadialProgress.module.scss:15` |
| Общий слой модалки | `--layer-transition` 300ms cubic-bezier(0.33,1,0.68,1); `--slide-transition` 300ms cubic-bezier(0.25,1,0.5,1); iOS 650ms | — | `styles/_variables.scss` (:root, ~стр.420-430) |
| Sheet/модалка transform | 0.25s ease-out | — | `PremiumMainModal.module.scss:99`, `GiveawayModal.module.scss:76`, `StarsSubscriptionModal.module.scss:76`, `StarsTransactionModal.module.scss:138` |
| Кнопка-«стек» (тарифы/крафт) | 0.1s ease border-color, opacity | — | `PremiumSubscriptionOption.module.scss:81,94` |
| Подписка/выбор | 0.2s | — | `StarsGiftModal.module.scss:86` (0.25s ease-out transform) |

Reduced-motion/без анимаций: `body.no-page-transitions` отключает `.transactionItem` анимацию и transition у кнопок (`Button.scss` no-ripple, `StarsBalanceModal` `:global(body.no-page-transitions)`); `.noAnimation` у Sparkles/табов → `animation: none`/`transition: none`; `body.in-background` ставит на паузу sparkles.

## 8. Стекло (liquid glass)

| Элемент | Значение | Источник |
|---|---|---|
| Фильтр фона | `backdrop-filter: var(--glass-filter)`; по умолчанию `blur(1.25rem) saturate(180%)` | `styles/_mixins.scss:278-281` |
| Без glass (`without-glass`) | fallback `blur(10px)` для меню; для модалок `blur(25px)` с bg rgba(0,0,0,0.2) (dark) | `_mixins.scss:405,376`; `StarsBalanceModal` через `.dialog` `--modal-glass-tint: 100%` |
| Тинт поверхности | `color-mix(in srgb, <color> var(--glass-tint), transparent)`; `--glass-tint` light 72% / dark 70% | `_mixins.scss` (glass-surface), `_variables.scss` |
| Тень | `--shadow-glass: 0 0.25rem 1.25rem -0.25rem rgba(0,0,0,0.48)` (dark), `--shadow-glass-light` (light) | `_mixins.scss` (glass-light-dark) |
| Кромка (highlight) | light: rgba(255,255,255,0.85) верх/низ; dark 0.1 | `_variables.scss`, `_mixins.scss` |
| Блик reflection | light 0.55, dark 0.05 | `_mixins.scss` |
| Акцентная кнопка glass | bg `color-mix(primary max(tint,80%))`; box-shadow `inset 0 1px 0 rgba(255,255,255,0.25)` | `_mixins.scss` (glass-accent-button, `$glass-accent-edge`) |
| Пилюля-бейдж звезды | blur(50px) на bluredStarsBadge; blur(0.5rem) на ценниках | `Button.scss:258`, `SavedGift.module.scss:56,83` |
| Затемнённый фон (craft) | blur(25px) / blur(12px) (select) | `GiftCraftModal.module.scss:364,391`; `GiftCraftSelectModal.module.scss:161` |
| Фон фона подарка | НЕ использовать большие blur-поверхности поверх анимированной сетки (`backdrop-filter: none`) | `GiftItem.module.scss:83-84` |
| Маска шапки при скролле | mask-image linear-gradient, fade 1rem, высота 3.5rem; transition mask-position 0.25s ease-out | `_mixins.scss` (scroll-header-mask) |
| Footer модалки | gradient fade к `--color-background` 70%→transparent | `PremiumMainModal.module.scss` `.footer` |

## 9. Радиусы и corner-shape

| Элемент | Значение | Источник |
|---|---|---|
| Модалка craft | border-radius `--border-radius-modal` (2rem) + `corner-shape: squircle` | `modals/gift/craft/GiftCraftModal.module.scss:24-26` |
| Glass-поверхность | `corner-shape: inherit` (наследует squircle/round от родителя) | `_mixins.scss:333` |
| Кнопка | `--border-radius-button` 1.75rem (pill) | `Button.scss` `.Button` |
| Плитка подарка / saved gift | 0.625rem | `GiftItem`, `SavedGift` |
| Опция top-up | 0.625rem | `StarTopupOptionList` |
| Строка транзакции/подписки | 0.5rem | `StarsTransactionItem`, `StarsSubscriptionItem` |
| Тариф Premium | `--border-radius-default` 1rem | `PremiumSubscriptionOption` |
| Бейдж скидки | `--border-radius-default-small` 0.625rem | `PremiumSubscriptionOption` `.discount` |
| Плавающий бейдж прогресса | 1rem (pill), контейнер 0.5rem | `PremiumProgress.module.scss` |
| Трек прогресса | 0.625rem | `PremiumProgress.module.scss` `.root` |
| Чип чаевых | 1.375rem | `Checkout.module.scss` `.tipsItem` |
| Пузырь подписи | 1rem 1rem 1rem 0 | `GiftCaption.module.scss` |

Вывод по corner-shape: в денежной зоне squircle применён только к craft-модалке; остальное — обычное скругление.

## 10. Пустые состояния

| Элемент | Значение | Источник |
|---|---|---|
| Контейнер NothingFound | flex center; colour `--color-text-meta`; при sticker/description — column | `common/NothingFound.scss` |
| Описание | margin 1rem 0 0; font 0.875rem; text-secondary; center | `NothingFound.scss` `.description` |
| Стикер | margin-bottom 1rem | `.sticker` |
| Поиск подарков (пусто) | fade-in opacity 0.15s ease-in | `modals/gift/ResaleGiftsNotFound.module.scss:22` |

## 11. Модалки и шапки

| Элемент | Значение | Источник |
|---|---|---|
| Баланс-модалка: диалог | `--modal-content-block-padding: 0`; `--modal-glass-tint: 100%` | `StarsBalanceModal.module.scss` `.dialog` |
| Шапка баланса | `isolation: isolate`; градиент-полоса `::before` от `--modal-background-color` (last 1rem) → transparent; opacity `--header-strip-opacity` | `StarsBalanceModal.module.scss` `.header` |
| Тело баланса | gap 1rem; scrollable-padding по шапке; bottom padding 1rem | `.content` |
| История (высота) | min-height `calc(var(--_height) - var(--modal-header-height) - 1rem)` | `.history` |
| Фиксированная высота | min(40rem + header, max-height) | `.fixedHeight` |
| Premium-модалка | max-width 55vh; мобильная (≤600px) — 100% высоты | `PremiumMainModal.module.scss` |
| Premium-футер | padding 1rem; без glass: border-top 0.0625rem `--color-borders`, bg `--color-background` | `.footer` |
| Premium-шапка | absolute, height 3.5rem, padding 0.5rem, transition transform 0.25s ease-out; hidden → translateY(-100%) | `.header`, `.hidden-header` |
| Закрыть кнопку | top/left 0.875rem | `.close-button` |
| Подарок-шапка (uniq) | blur(50px); transition transform 250ms | `modals/gift/UniqueGiftHeader.module.scss:38,50` |
| Stars-subscription | modal transform 0.25s ease-out | `modals/stars/subscription/StarsSubscriptionModal.module.scss:76` |
| Крафт-модалка | radius 2rem squircle; opacity 1s на фон | `GiftCraftModal.module.scss:24-26,105` |

## 12. Что применить в ките (telegram-native-ui)

1. Градиенты как токены: `--stars-gradient: linear-gradient(90deg,#FFAA00 0%,#FFCD3A 100%)` и `--premium-gradient: linear-gradient(84.4deg,#6C93FF -4.85%,#976FFF 51.72%,#DF69D1 110.7%)` (одна точка правды, сейчас в Web A продублирован в Button.scss и PremiumMainModal с немного иными стопами).
2. Токены подарочной редкости: `--color-gift-{uncommon,rare,epic,legendary}` и `-bg` (alpha 0.15), плюс бейдж `inverted` (белый текст на цвете) — один компонент RarityBadge.
3. Звезда Stars: компонент `StarIcon` с типами regular (currentColor/primary), premium (градиент 6B93FF→976FFF→E46ACE), gold (градиент FFF0C2/FFD147/E58F0D) и размерами 1rem/1.25rem/1.5rem/adaptive; обводка `filter-outline(1px, bg)` для наложения на аватар.
4. Баланс: шрифт 1.75rem/500 с иконкой margin 0.25rem; USD-строка 1rem text-secondary; колонка balanceInfo с line-height 1.
5. Строка транзакции/подписки: padding `0.5rem 0.75rem 0.4375rem 0.5rem`, radius 0.5rem, gap 0.75rem, title 1rem/600 lh 1.3125rem, описание 0.875rem lh 1.25rem, hover bg `--color-chat-hover` 0.25s — вынести в `ListRow` для денежных списков.
6. Опция пополнения (сетка 2×): bg `--color-background-secondary` → hover/active `--color-background-secondary-accent`, radius 0.625rem, padding 1rem, сумма 1.5rem/500 (1rem ≤450px).
7. Кнопка: высота 3rem, radius `--border-radius-button`, uppercase, вариант `stars` (#ffb727 / dark #cf8920, active #ffb727cc), вариант `premium` (background gradient), `bluredStarsBadge` (rgba(0,0,0,0.2) + blur 50px).
8. Блик кнопки/скелетона: wave 2s cubic-bezier(0.4,0,0.6,1) infinite, translateX -100%→100%; и блёстки sparkle 5s (translate + opacity 0→1 на 15%→0).
9. Тариф (radio-карточка): box-shadow 0 0 0 1px `--color-borders-input` (active 2px primary), padding-inline 4.5rem 1rem (радио слева 1.25rem), скидка-бейдж primary bg, radius `--border-radius-default`.
10. Premium-прогресс/бейдж: трек 2rem radius 0.625rem bg menu-separator; позитивный слой premium-gradient; negative #CE4C47; плавающий бейдж 2rem pill, анимации slide-in 0.5s и rotate-in 0.5s ease-in-out.
11. Стекло: `--glass-filter: blur(1.25rem) saturate(180%)`, tint 72%/70%, `--shadow-glass` (dark 0 0.25rem 1.25rem -0.25rem rgba(0,0,0,0.48)), highlight 0.85/0.1; fallback без стекла: blur(25px) и bg rgba(0,0,0,0.2).
12. Табы: 0.9375rem/500, gap 0.25rem, активный индикатор clip-path по `--slide-transition` 300ms cubic-bezier(0.25,1,0.5,1), фон `--color-interactive-element-hover`.
13. Радиусы: модалка 2rem + `corner-shape: squircle` (только craft), кнопка 1.75rem, карточка 1rem, мелкие 0.625rem, чип 1.375rem.
14. Пустое состояние: colour `--color-text-meta`, описание 0.875rem text-secondary center, margin-top 1rem, стикер margin-bottom 1rem.
15. Анимации-«no-motion» правило: `body.no-page-transitions` отключает появление строк и transition кнопок; `body.in-background` ставит sparkles на паузу.

## Ограничения

- Не полностью разобраны: `modals/stars/transaction/StarsTransactionModal`, `modals/stars/gift/StarsGiftModal`, `modals/gift/GiftModal`, `modals/gift/info/*`, `modals/gift/craft/GiftCraftModal` (кроме анимаций и радиусов), `payment/PaymentModal`, `payment/ConfirmPayment` — извлечены только ключевые токены из их стилей и общих миксинов.
- Точные строки для части значений приведены по файлу и селектору, а не по номеру строки (там, где номер не был получен напрямую).
