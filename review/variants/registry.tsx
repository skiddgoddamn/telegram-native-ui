import type { ComponentType } from 'react';
import * as C from './controls';
import * as L from './lists';
import * as O from './overlays';

export interface Variant { label: string; note: string; current?: boolean; Comp: ComponentType }
export interface Entry { id: string; title: string; hint: string; variants: [Variant, Variant, Variant] }

/** Batch 1 (most used first). To add a batch: create variants in a new file, append entries here. */
export const REGISTRY: Entry[] = [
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
