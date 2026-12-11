import type { ComponentType } from 'react';
import * as C from './controls';
import * as L from './lists';
import * as O from './overlays';
import * as B from './batch2';
import * as R from './refine';
import * as D from './batch4';

export interface Variant { label: string; note: string; current?: boolean; Comp: ComponentType }
export interface Entry { batch?: 1 | 2 | 3 | 4; id: string; title: string; hint: string; variants: [Variant, Variant, Variant] }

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
    { label: 'iOS list', note: 'MATCHES Telegram iOS (ItemListUI): 16px left inset, hairline separators, 44px rows, 17px text, trailing blue check for single choice.', Comp: B.CheckC },
    { label: 'Web K square', note: 'Telegram Web K: 20px square, 5px radius, 2px grey border, fill + check draw 0.2s.', Comp: B.CheckB }] },
  { id: 'slider', title: 'Slider', hint: 'volume, ranges', variants: [
    { label: 'Kit Slider', current: true, note: 'Kit Slider with label and value.', Comp: B.SliderA },
    { label: 'iOS slider', note: 'MATCHES Telegram iOS: thin track, large white thumb with shadow, end icons.', Comp: B.SliderC },
    { label: 'Web K range', note: 'Telegram Web K: 5px track, accent fill, small round thumb.', Comp: B.SliderB }] },
  { id: 'progress', title: 'Progress / spinner', hint: 'upload, loading', variants: [
    { label: 'Kit ProgressBar + Spinner', current: true, note: 'Kit ProgressBar, indeterminate, Spinner.', Comp: B.ProgA },
    { label: 'iOS indicator', note: 'MATCHES Telegram iOS (ActivityIndicator): 22px ring, 2px line, 30deg cutout, slow spin; thin bar.', Comp: B.ProgIos },
    { label: 'Web K preloader', note: 'Telegram Web K: 5px bar; spinner is a 75% arc, 3px round stroke, 1s linear.', Comp: B.ProgB }] },
  { id: 'skeleton', title: 'Skeleton / loading list', hint: 'placeholder while loading', variants: [
    { label: 'Kit SkeletonList', current: true, note: 'Kit SkeletonList.', Comp: B.SkelA },
    { label: 'iOS shimmer rows', note: 'iOS-style rows, 16px inset, hairline separators, soft grey sweep (approximate, not measured).', Comp: B.SkelIos },
    { label: 'Web K shimmer', note: 'Telegram Web K: light band sweeps 2s cubic-bezier(.4,0,.6,1), band alpha .2.', Comp: B.SkelB }] },
  { id: 'chips', title: 'Chips / tags / filters', hint: 'filter lists, pick tags', variants: [
    { label: 'Kit ChipGroup', current: true, note: 'Kit ChipGroup with counts.', Comp: B.ChipsA },
    { label: 'iOS folder tabs', note: 'iOS chat-folder text tabs with count badge and underline (approximate, not measured).', Comp: B.ChipsIos },
    { label: 'Web K folder pills', note: 'Telegram Web K chat folders: 40px bar, 14px pills, counts in accent.', Comp: B.ChipsB }] },
  { id: 'search', title: 'Search field', hint: 'filter chats and lists', variants: [
    { label: 'Kit SearchField', current: true, note: 'Kit SearchField.', Comp: B.SearchA },
    { label: 'iOS grey + Cancel', note: 'MATCHES Telegram iOS (SearchBarNode): 36px field, ~10.5px radius, 17px text, semibold-less Cancel link on focus.', Comp: B.SearchC },
    { label: 'Web K pill', note: 'Telegram Web K: 44px, fully round, 1px border, accent border on focus.', Comp: B.SearchB }] },
  { id: 'menu', title: 'Context menu', hint: 'long press / right click', variants: [
    { label: 'Kit Menu', current: true, note: 'Kit Menu (opened).', Comp: B.MenuA },
    { label: 'iOS context menu', note: 'MATCHES Telegram iOS: 250px blurred card, icon right, hairline separators.', Comp: B.MenuC },
    { label: 'Web K menu', note: 'Telegram Web K: 16px radius, icon left, 180px min, blur, soft shadow.', Comp: B.MenuB }] },
  { id: 'date', title: 'Date picker', hint: 'choose a date', variants: [
    { label: 'Kit DateField', current: true, note: 'Kit DateField.', Comp: B.DateA },
    { label: 'iOS wheels', note: 'MATCHES Telegram iOS: three scrolling wheels with a highlight band.', Comp: B.DateC },
    { label: 'Calendar popup', note: 'Telegram Web K date popup: month header 20px, round day cells, text buttons.', Comp: B.DateB }] },
  { id: 'banner', title: 'Banner / info card', hint: 'pinned info, promo', variants: [
    { label: 'Kit Alert + Card', current: true, note: 'Kit Alert and Card.', Comp: B.BannerA },
    { label: 'iOS promo + notification card', note: 'MATCHES Telegram iOS: gradient promo card, floating notification card with action.', Comp: B.BannerC },
    { label: 'Web K pinned strip', note: 'Telegram Web K: 2px accent line, title + hint text, close; flat 16px card.', Comp: B.BannerB }] },
  { id: 'mainbutton', title: 'Bottom main button', hint: 'WebApp MainButton + secondary', variants: [
    { label: 'Kit Button in bar', current: true, note: 'Kit Button stretched in a bottom bar.', Comp: B.MainA },
    { label: 'Main + secondary stacked', note: 'MATCHES Telegram WebApp iOS (WebApp docs, not measured from iOS source): 50px / 12px radius, secondary below.', Comp: B.MainB },
    { label: 'Split pills + progress', note: 'Android-style alternative: side-by-side pills, loading state.', Comp: B.MainC } ] },
  { id: 'tooltip', title: 'Tooltip / popover', hint: 'hints and confirmations', variants: [
    { label: 'Kit Tooltip', current: true, note: 'Kit Tooltip (hover/focus the button).', Comp: B.TipA },
    { label: 'iOS callout + Android tooltip', note: 'MATCHES Telegram iOS callout card (plus Android plain tooltip).', Comp: B.TipC },
    { label: 'Web K tooltip', note: 'Telegram Web K: dark 74% blur, 15px radius, 9/16 padding, 19x8 arrow.', Comp: B.TipB }] },
  { id: 'stepper', title: 'Stepper / quantity', hint: 'counts in carts and forms', variants: [
    { label: 'Kit Stepper', current: true, note: 'Kit Stepper.', Comp: B.StepA },
    { label: 'iOS stepper', note: 'iOS UIStepper capsule (Telegram iOS has no stepper; platform convention).', Comp: B.StepB },
    { label: 'Round buttons', note: 'Material quantity: round outlined buttons around the value.', Comp: B.StepC } ] },
];

/** Refine batch (shown first): all options stay in the current kit's visual language. Ids are prefixed refine-. */
const REFINE: Entry[] = [
  { id: 'refine-section', title: 'Refine: Section header + footer', hint: 'your pick: iOS uppercase', variants: [
    { label: 'Current kit', current: true, note: 'Kit Section as is (18/28 bold header).', Comp: R.SecA },
    { label: 'Kit + iOS uppercase', note: 'Taken from iOS B: 13px uppercase hint header, 13px footer, 16px inset, 18px between groups. Kit rows, radius and separators unchanged.', Comp: R.SecB },
    { label: 'Kit + light touch', note: 'Taken from iOS B: small hint-colored header and footer inset 16px, 18px group spacing. Header stays sentence case, 14px semibold.', Comp: R.SecC } ] },
  { id: 'refine-empty', title: 'Refine: Empty state', hint: 'your pick: big emoji + wide CTA', variants: [
    { label: 'Current kit', current: true, note: 'Kit EmptyState as is.', Comp: R.EmpA },
    { label: 'Kit + big emoji + wide CTA', note: 'Taken from B: 96px emoji art, no bubble, full-width 50px action. Kit title, text colours and radius.', Comp: R.EmpB },
    { label: 'Kit + light touch', note: 'Taken from B: icon without the tinted bubble and 260px text width. Normal kit button.', Comp: R.EmpC } ] },
  { id: 'refine-checkbox', title: 'Refine: Checkbox / radio', hint: 'your pick: iOS list with trailing check', variants: [
    { label: 'Current kit', current: true, note: 'Kit Checkbox rows.', Comp: R.ChkA },
    { label: 'Kit selectable cells', note: 'Taken from iOS list: whole row selects, trailing blue check. Built from kit Section + Cell selected.', Comp: R.ChkB },
    { label: 'Kit cells + trailing box', note: 'Taken from iOS list: whole row toggles and the control sits at the end. Kit checkbox box kept.', Comp: R.ChkC } ] },
  { id: 'refine-date', title: 'Refine: Date picker', hint: 'your pick: iOS wheels', variants: [
    { label: 'Current kit', current: true, note: 'Kit DateField.', Comp: R.DatA },
    { label: 'Kit wheels', note: 'Taken from iOS wheels: three scrolling columns with a highlight band, in kit Section, soft accent band and kit text size.', Comp: R.DatB },
    { label: 'Kit row + inline wheels', note: 'Taken from iOS wheels: kit Cell showing the date, wheels expand under it on tap.', Comp: R.DatC } ] },
  { id: 'refine-banner', title: 'Refine: Banner / info card', hint: 'your pick: Web K pinned strip', variants: [
    { label: 'Current kit', current: true, note: 'Kit Alert and Card.', Comp: R.BanA },
    { label: 'Kit pinned strip', note: 'Taken from Web K strip: 2px accent line, accent title, hint text, close icon. Kit radius, fill and Card.', Comp: R.BanB },
    { label: 'Kit Alert + accent edge', note: 'Taken from Web K strip: flat fill with a 3px accent edge on the kit Alert, no outline.', Comp: R.BanC } ] },
  { id: 'refine-mainbutton', title: 'Refine: Bottom main button', hint: 'your pick: split buttons + loading', variants: [
    { label: 'Current kit', current: true, note: 'Kit Button stretched in a bar.', Comp: R.MbA },
    { label: 'Kit split + loading', note: 'Taken from Android split: Cancel and primary side by side, loading state. Kit Button size l and radius.', Comp: R.MbB },
    { label: 'Kit primary + plain', note: 'Taken from the split idea: wide primary and a plain secondary, no pills.', Comp: R.MbC } ] },
  { id: 'refine-tooltip', title: 'Refine: Tooltip', hint: 'your pick: Web K dark tooltip with arrow', variants: [
    { label: 'Current kit', current: true, note: 'Kit tooltip bubble (shown open).', Comp: R.TipA },
    { label: 'Kit + blur + arrow', note: 'Taken from Web K: translucent dark blur bubble, arrow, soft shadow. Kit radius and 13px type.', Comp: R.TipB },
    { label: 'Kit + arrow', note: 'Taken from Web K: only the arrow pointer added to the kit bubble.', Comp: R.TipC } ] },
];

/** Batch 4: components not covered by earlier batches. */
const BATCH4: Entry[] = [
  { id: 'textarea', title: 'Textarea', hint: 'multiline input', variants: [
    { label: 'Current kit', current: true, note: 'Kit Textarea with label, hint, error.', Comp: D.TxtA },
    { label: 'Kit + counter', note: 'Taken from Telegram caption fields: live character counter under the field, kit Textarea unchanged.', Comp: D.TxtB },
    { label: 'Kit + light hint', note: 'Taken from iOS footers: helper text 13px hint, inset 16px, error stays red.', Comp: D.TxtC } ] },
  { id: 'badge', title: 'Badge / unread counter', hint: 'counts and labels', variants: [
    { label: 'Current kit', current: true, note: 'Kit Badge tones and counts in cells.', Comp: D.BadA },
    { label: 'Kit + Telegram pill', note: 'Taken from the Telegram unread pill: 20px high, 6px side padding, bold 13px, same kit tones.', Comp: D.BadB },
    { label: 'Kit on avatar corner', note: 'Taken from chat list: badge pinned to the avatar corner with a ring in the section colour.', Comp: D.BadC } ] },
  { id: 'accordion', title: 'Accordion / FAQ', hint: 'expandable rows', variants: [
    { label: 'Current kit', current: true, note: 'Kit Accordion.', Comp: D.AccA },
    { label: 'Kit in a card', note: 'Taken from iOS grouped lists: one rounded card, 1px separators, accent titles.', Comp: D.AccB },
    { label: 'Kit multi-open + light', note: 'Several panels open, hint-colored body text, lighter title weight.', Comp: D.AccC } ] },
  { id: 'choicecard', title: 'Choice card / plan picker', hint: 'pick one plan or option', variants: [
    { label: 'Current kit', current: true, note: 'Kit ChoiceCard.', Comp: D.ChoA },
    { label: 'Kit + icon tile', note: 'Taken from iOS settings: accent icon tile at the start; selected card gets an accent outline.', Comp: D.ChoB },
    { label: 'Kit flat', note: 'Taken from iOS lists: no outline, flat row, only the check marks the selection.', Comp: D.ChoC } ] },
  { id: 'actionsheet', title: 'Action sheet', hint: 'choose an action', variants: [
    { label: 'Current kit', current: true, note: 'Kit ActionSheet (static mock of its markup).', Comp: D.ActA },
    { label: 'Kit separated cancel', note: 'Taken from iOS: action group and Cancel as two separate cards with a gap.', Comp: D.ActB },
    { label: 'Kit centered labels', note: 'Centered labels, no icons, bold Cancel.', Comp: D.ActC } ] },
  { id: 'pager', title: 'Pagination', hint: 'long lists, tables', variants: [
    { label: 'Current kit', current: true, note: 'Kit Pager.', Comp: D.PagA },
    { label: 'Kit pill current', note: 'Taken from Web K chips: current page as a filled accent pill.', Comp: D.PagB },
    { label: 'Kit compact', note: 'Siblings 0, hint-colored numbers, accent current page.', Comp: D.PagC } ] },
  { id: 'filepicker', title: 'File picker / dropzone', hint: 'upload', variants: [
    { label: 'Current kit', current: true, note: 'Kit FilePicker button + dropzone.', Comp: D.FilA },
    { label: 'Kit dashed accent zone', note: 'Taken from Telegram attach: dashed accent border, soft accent fill.', Comp: D.FilB },
    { label: 'Kit plain zone', note: 'Solid hint border, no fill.', Comp: D.FilC } ] },
];

export const REGISTRY: Entry[] = [...BATCH4.map((e) => ({ ...e, batch: 4 as const })), ...REFINE.map((e) => ({ ...e, batch: 3 as const })), ...BATCH1.map((e) => ({ ...e, batch: 1 as const })), ...BATCH2.map((e) => ({ ...e, batch: 2 as const }))];
