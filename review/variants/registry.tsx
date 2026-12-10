import type { ComponentType } from 'react';
import * as C from './controls';
import * as L from './lists';
import * as O from './overlays';
import * as B from './batch2';

export interface Variant { label: string; note: string; current?: boolean; Comp: ComponentType }
export interface Entry { batch?: 1 | 2; id: string; title: string; hint: string; variants: [Variant, Variant, Variant] }

/** Batch 1 (most used first). To add a batch: create variants in a new file, append entries here. */
const BATCH1: Entry[] = [
  { id: 'tabs', title: 'Tabs / segmented control', hint: 'switch between 3-4 views', variants: [
    { label: 'Underline tabs', current: true, note: 'Kit Tabs (underline).', Comp: C.TabsA },
    { label: 'Segmented', note: 'Kit SegmentedControl, iOS capsule.', Comp: C.TabsB },
    { label: 'Scrolling chips', note: 'Telegram chat-folder style pills with counters.', Comp: C.TabsC } ] },
  { id: 'button', title: 'Button', hint: 'primary / secondary / plain, sizes', variants: [
    { label: 'Kit buttons', current: true, note: 'Kit Button filled / tinted / plain, s m l.', Comp: C.ButtonA },
    { label: 'Bottom-bar big', note: 'Full-width 50px, 12px radius, like MainButton.', Comp: C.ButtonB },
    { label: 'Pill buttons', note: 'Fully rounded pills with icons.', Comp: C.ButtonC } ] },
  { id: 'cell', title: 'List cell', hint: 'title / subtitle / icon / chevron / value', variants: [
    { label: 'Kit Cell', current: true, note: 'Kit Cell + CellIcon in a Section.', Comp: L.CellA },
    { label: 'iOS settings', note: 'Colored icon tiles, value + chevron, inset separators.', Comp: L.CellB },
    { label: 'Android flat', note: 'Edge-to-edge, 72px rows, circle icons, no chevron.', Comp: L.CellC } ] },
  { id: 'section', title: 'Section header + footer', hint: 'grouping of rows', variants: [
    { label: 'Kit Section', current: true, note: 'Kit Section with header and footer.', Comp: L.SectionA },
    { label: 'iOS uppercase', note: 'Small uppercase grey header, footer 13px.', Comp: L.SectionB },
    { label: 'Android blue header', note: 'Bold accent header, full-width block, divider between groups.', Comp: L.SectionC } ] },
  { id: 'switch', title: 'Switch row', hint: 'toggle in a list', variants: [
    { label: 'Kit Switch', current: true, note: 'Kit Switch with label and hint.', Comp: C.SwitchA },
    { label: 'iOS toggle', note: '51x31 green capsule.', Comp: C.SwitchB },
    { label: 'Material 3', note: 'Accent track, thumb with check icon.', Comp: C.SwitchC } ] },
  { id: 'input', title: 'Text input + label + error', hint: 'forms', variants: [
    { label: 'Kit Input', current: true, note: 'Kit Input, label above, error below.', Comp: C.InputA },
    { label: 'Inline in cell', note: 'Label left, value right inside grouped list; error in footer.', Comp: C.InputB },
    { label: 'Outlined floating', note: 'Material outlined field, floating label.', Comp: C.InputC } ] },
  { id: 'select', title: 'Select / picker row', hint: 'choose one of several', variants: [
    { label: 'Kit Select', current: true, note: 'Kit Select (native select styled).', Comp: C.SelectA },
    { label: 'Value row + menu', note: 'iOS menu: value + up/down chevrons, popover list.', Comp: C.SelectB },
    { label: 'Radio list', note: 'Android dialog-style radio options inline.', Comp: C.SelectC } ] },
  { id: 'sheet', title: 'Modal / bottom sheet', hint: 'confirm, pick, details', variants: [
    { label: 'Kit sheet', current: true, note: 'Kit sheet markup/classes (mock inside frame).', Comp: O.SheetA },
    { label: 'Action sheet', note: 'iOS stacked action sheet with separate Cancel.', Comp: O.SheetB },
    { label: 'Center alert', note: 'Centered dialog with two buttons.', Comp: O.SheetC } ] },
  { id: 'toast', title: 'Toast / snackbar', hint: 'transient feedback', variants: [
    { label: 'Kit toasts', current: true, note: 'Kit ToastList: dark capsule above the bottom.', Comp: O.ToastA },
    { label: 'Top banner', note: 'iOS-style banner dropping from the top with icon.', Comp: O.ToastB },
    { label: 'Snackbar', note: 'Android full-width bottom snackbar with action.', Comp: O.ToastC } ] },
  { id: 'avatar', title: 'Avatar + badge', hint: 'people, unread counts', variants: [
    { label: 'Kit Avatar + Badge', current: true, note: 'Kit sizes and badge tones.', Comp: O.AvatarA },
    { label: 'Gradient + status dot', note: 'Telegram gradient circles, online dot, corner count.', Comp: O.AvatarB },
    { label: 'Squircle', note: 'Rounded squares (channels / forum topics), unread pill.', Comp: O.AvatarC } ] },
  { id: 'empty', title: 'Empty state', hint: 'nothing here yet', variants: [
    { label: 'Kit Placeholder', current: true, note: 'Kit EmptyState with icon, text, action.', Comp: O.EmptyA },
    { label: 'Big emoji + CTA', note: 'Telegram-like large sticker, short text, wide button.', Comp: O.EmptyB },
    { label: 'Inline compact', note: 'Small centered hint inside the list area, text link action.', Comp: O.EmptyC } ] },
  { id: 'navbar', title: 'Navigation / top bar with back', hint: 'screen header', variants: [
    { label: 'Kit PageHeader', current: true, note: 'Kit PageHeader (iOS: centered title, chevron + label).', Comp: O.NavA },
    { label: 'Large title', note: 'iOS large left title under a compact back row.', Comp: O.NavB },
    { label: 'Material toolbar', note: 'Android left-aligned title, arrow, action icons.', Comp: O.NavC } ] },
];
/** Batch 2. Notes say which variant matches real Telegram (Web K = tweb values measured from the repo; iOS / Android from platform conventions). */
const BATCH2: Entry[] = [
  { id: 'checkbox', title: 'Checkbox / radio', hint: 'multi and single choice', variants: [
    { label: 'Kit Checkbox', current: true, note: 'Kit Checkbox + radio in Sections.', Comp: B.CheckA },
    { label: 'Web K square', note: 'MATCHES Telegram Web K: 20px square, 5px radius, 2px grey border, fill + check draw 0.2s.', Comp: B.CheckB },
    { label: 'iOS checkmark list', note: 'MATCHES Telegram iOS: single choice = trailing blue check; multi = round fill.', Comp: B.CheckC } ] },
  { id: 'slider', title: 'Slider', hint: 'volume, ranges', variants: [
    { label: 'Kit Slider', current: true, note: 'Kit Slider with label and value.', Comp: B.SliderA },
    { label: 'Web K range', note: 'MATCHES Telegram Web K: 5px track, accent fill, small round thumb.', Comp: B.SliderB },
    { label: 'iOS slider', note: 'MATCHES Telegram iOS: 4px track, 28px white thumb with shadow, end icons.', Comp: B.SliderC } ] },
  { id: 'progress', title: 'Progress / spinner', hint: 'upload, loading', variants: [
    { label: 'Kit ProgressBar + Spinner', current: true, note: 'Kit ProgressBar, indeterminate, Spinner.', Comp: B.ProgA },
    { label: 'Web K preloader', note: 'MATCHES Telegram Web K: 5px bar; spinner is a 75% arc, 3px round stroke, 1s linear.', Comp: B.ProgB },
    { label: 'Material ring + bar', note: 'MATCHES Telegram Android: 4px indeterminate bar, ring with percent.', Comp: B.ProgC } ] },
  { id: 'skeleton', title: 'Skeleton / loading list', hint: 'placeholder while loading', variants: [
    { label: 'Kit SkeletonList', current: true, note: 'Kit SkeletonList.', Comp: B.SkelA },
    { label: 'Shimmer wave', note: 'MATCHES Telegram Web K: light band sweeps 2s cubic-bezier(.4,0,.6,1), band alpha .2.', Comp: B.SkelB },
    { label: 'Pulse', note: 'Opacity pulse (Telegram Android style placeholders), no sweeping band.', Comp: B.SkelC } ] },
  { id: 'chips', title: 'Chips / tags / filters', hint: 'filter lists, pick tags', variants: [
    { label: 'Kit ChipGroup', current: true, note: 'Kit ChipGroup with counts.', Comp: B.ChipsA },
    { label: 'Folder pills', note: 'MATCHES Telegram Web K chat folders: 40px bar, 14px pills, counts in accent.', Comp: B.ChipsB },
    { label: 'Material filter chips', note: 'MATCHES Telegram Android / Material: 32px, 8px radius, outlined, check when on.', Comp: B.ChipsC } ] },
  { id: 'search', title: 'Search field', hint: 'filter chats and lists', variants: [
    { label: 'Kit SearchField', current: true, note: 'Kit SearchField.', Comp: B.SearchA },
    { label: 'Web K pill', note: 'MATCHES Telegram Web K: 44px, fully round, 1px border, accent border on focus.', Comp: B.SearchB },
    { label: 'iOS grey + Cancel', note: 'MATCHES Telegram iOS: 36px grey field, 10px radius, Cancel link on focus.', Comp: B.SearchC } ] },
  { id: 'menu', title: 'Context menu', hint: 'long press / right click', variants: [
    { label: 'Kit Menu', current: true, note: 'Kit Menu (opened).', Comp: B.MenuA },
    { label: 'Web K menu', note: 'MATCHES Telegram Web K: 16px radius, icon left, 180px min, blur, soft shadow.', Comp: B.MenuB },
    { label: 'iOS context menu', note: 'MATCHES Telegram iOS: 250px blurred card, icon right, hairline separators.', Comp: B.MenuC } ] },
  { id: 'date', title: 'Date picker', hint: 'choose a date', variants: [
    { label: 'Kit DateField', current: true, note: 'Kit DateField.', Comp: B.DateA },
    { label: 'Calendar popup', note: 'MATCHES Telegram Web K date popup: month header 20px, round day cells, text buttons.', Comp: B.DateB },
    { label: 'iOS wheels', note: 'MATCHES Telegram iOS: three scrolling wheels with a highlight band.', Comp: B.DateC } ] },
  { id: 'banner', title: 'Banner / info card', hint: 'pinned info, promo', variants: [
    { label: 'Kit Alert + Card', current: true, note: 'Kit Alert and Card.', Comp: B.BannerA },
    { label: 'Pinned strip + card', note: 'MATCHES Telegram Web K: 2px accent line, title + hint text, close; flat 16px card.', Comp: B.BannerB },
    { label: 'Promo + notification card', note: 'MATCHES Telegram iOS / Android: gradient promo, floating card with action.', Comp: B.BannerC } ] },
  { id: 'mainbutton', title: 'Bottom main button', hint: 'WebApp MainButton + secondary', variants: [
    { label: 'Kit Button in bar', current: true, note: 'Kit Button stretched in a bottom bar.', Comp: B.MainA },
    { label: 'Main + secondary stacked', note: 'MATCHES Telegram WebApp iOS: 50px / 12px radius, secondary below.', Comp: B.MainB },
    { label: 'Split pills + progress', note: 'MATCHES Telegram WebApp Android: side-by-side pills, loading state.', Comp: B.MainC } ] },
  { id: 'tooltip', title: 'Tooltip / popover', hint: 'hints and confirmations', variants: [
    { label: 'Kit Tooltip', current: true, note: 'Kit Tooltip (hover/focus the button).', Comp: B.TipA },
    { label: 'Web K tooltip', note: 'MATCHES Telegram Web K: dark 74% blur, 15px radius, 9/16 padding, 19x8 arrow.', Comp: B.TipB },
    { label: 'iOS callout + Android tooltip', note: 'MATCHES Telegram iOS callout card and Android plain tooltip.', Comp: B.TipC } ] },
  { id: 'stepper', title: 'Stepper / quantity', hint: 'counts in carts and forms', variants: [
    { label: 'Kit Stepper', current: true, note: 'Kit Stepper.', Comp: B.StepA },
    { label: 'iOS stepper', note: 'iOS UIStepper capsule (Telegram has no stepper; platform convention).', Comp: B.StepB },
    { label: 'Round buttons', note: 'Material quantity: round outlined buttons around the value.', Comp: B.StepC } ] },
];
export const REGISTRY: Entry[] = [...BATCH1.map((e) => ({ ...e, batch: 1 as const })), ...BATCH2.map((e) => ({ ...e, batch: 2 as const }))];
