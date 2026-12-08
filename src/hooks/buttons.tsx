'use client';
import { useEffect, useRef } from 'react';
import { getWebApp, type BottomButton } from './webapp';

/** Show Telegram's native Back button while mounted (and `visible`). */
export function useBackButton(onClick: () => void, visible = true): { supported: boolean } {
  const cb = useRef(onClick);
  cb.current = onClick;
  useEffect(() => {
    const b = getWebApp()?.BackButton;
    if (!b || !visible) return;
    const handler = () => cb.current();
    b.onClick(handler);
    b.show();
    return () => { b.offClick(handler); b.hide(); };
  }, [visible]);
  return { supported: !!getWebApp()?.BackButton };
}

export function useSettingsButton(onClick: () => void, visible = true): { supported: boolean } {
  const cb = useRef(onClick);
  cb.current = onClick;
  useEffect(() => {
    const b = getWebApp()?.SettingsButton;
    if (!b || !visible) return;
    const handler = () => cb.current();
    b.onClick(handler);
    b.show();
    return () => { b.offClick(handler); b.hide(); };
  }, [visible]);
  return { supported: !!getWebApp()?.SettingsButton };
}

export interface BottomButtonOptions {
  text: string;
  onClick: () => void;
  color?: string;
  textColor?: string;
  disabled?: boolean;
  loading?: boolean;
  visible?: boolean;
  shine?: boolean;
}

function useBottomButton(which: 'MainButton' | 'SecondaryButton', o: BottomButtonOptions): { supported: boolean } {
  const cb = useRef(o.onClick);
  cb.current = o.onClick;
  const { text, color, textColor, disabled, loading, visible = true, shine } = o;
  useEffect(() => {
    const b = getWebApp()?.[which] as BottomButton | undefined;
    if (!b) return;
    const handler = () => cb.current();
    b.onClick(handler);
    return () => { b.offClick(handler); b.hide(); b.hideProgress(); };
  }, [which]);
  useEffect(() => {
    const b = getWebApp()?.[which] as BottomButton | undefined;
    if (!b) return;
    b.setParams({ text, ...(color ? { color } : {}), ...(textColor ? { text_color: textColor } : {}), is_active: !disabled, is_visible: visible, ...(shine !== undefined ? { has_shine_effect: shine } : {}) });
    if (loading) b.showProgress(); else b.hideProgress();
  }, [which, text, color, textColor, disabled, loading, visible, shine]);
  return { supported: !!getWebApp()?.[which] };
}

export const useMainButton = (o: BottomButtonOptions) => useBottomButton('MainButton', o);
export const useSecondaryButton = (o: BottomButtonOptions) => useBottomButton('SecondaryButton', o);

/** Declarative native main button: `<MainButton text="Pay" onClick={...} />`. Renders nothing. */
export function MainButton(props: BottomButtonOptions): null { useMainButton(props); return null; }
export function SecondaryButton(props: BottomButtonOptions): null { useSecondaryButton(props); return null; }
