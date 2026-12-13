import { useEffect, useState, type ReactNode } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Banner, DateWheels, Alert, AppRoot, AppShell, Avatar, Button, Cell, DateField, Drawer, IconButton, Input, InlineEdit, Menu, Modal, MultiSelect, Placeholder, SegmentedControl, Section, Select, Sidebar, Skeleton, SkeletonCards, SkeletonList, Switch, Textarea, Tooltip, dialog, toast, Card } from '../src';

/** Parity with Retensy's original cabinet UI: kit components under appearance="cabinet" (see .scratch/kit-retheme). */
const meta: Meta = {
  title: 'Patterns/Parity',
  parameters: { layout: 'fullscreen', ownRoot: true },
  decorators: [(Story, ctx) => <AppRoot appearance="cabinet" scheme={ctx.globals.scheme} syncBars={false}><div className="sb-frame"><Story /></div></AppRoot>],
};
export default meta;
type S = StoryObj;

const Row = ({ children, label }: { children: ReactNode; label?: string }) => (
  <div style={{ marginBottom: 20 }}>{label && <div style={{ fontSize: 11, opacity: 0.55, marginBottom: 6 }}>{label}</div>}<div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>{children}</div></div>
);
const Shot = ({ children }: { children: ReactNode }) => (
  <div id="shot" style={{ padding: 28, background: 'var(--tg-bg)', color: 'var(--tg-text)', display: 'inline-block', width: 'fit-content', minWidth: 'min(480px, 100%)', maxWidth: '100%', boxSizing: 'border-box' }}>{children}</div>
);
const Behind = () => <div style={{ padding: 24, background: 'var(--tg-secondary-bg)', color: 'var(--tg-text)', minHeight: '100vh' }}>Page content behind</div>;
const Plus = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>;
const Check = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-10" /></svg>;

export const ButtonStory: S = {
  name: 'button',
  render: () => (
    <Shot>
      <Row label="primary / secondary / ghost / danger / success / glass">
        {(['filled', 'tinted', 'plain', 'danger', 'success', 'glass'] as const).map((v, i) => <Button key={v} variant={v}>{['primary', 'secondary', 'ghost', 'danger', 'success', 'glass'][i]}</Button>)}
      </Row>
      <Row label="sm / md / lg"><Button size="s">Small</Button><Button>Medium</Button><Button size="l">Large</Button></Row>
      <Row label="loading"><Button loading>Loading</Button><Button variant="tinted" loading>Loading</Button></Row>
      <Row label="disabled">{(['filled', 'tinted', 'plain', 'danger'] as const).map((v, i) => <Button key={v} variant={v} disabled>{['primary', 'secondary', 'ghost', 'danger'][i]}</Button>)}</Row>
      <Row label="with icon"><Button before={<Plus />}>Добавить</Button><Button variant="tinted" size="s" before={<Check />}>Готово</Button></Row>
    </Shot>
  ),
};

export const Inputs: S = {
  name: 'inputs',
  render: () => {
    const [s, setS] = useState('b');
    return (
      <Shot>
        <div style={{ width: 'min(420px, 100%)', display: 'grid', gap: 14 }}>
          <Input aria-label="Placeholder" placeholder="Input placeholder" />
          <Input aria-label="Filled" defaultValue="Filled value" />
          <Input aria-label="Disabled" disabled defaultValue="Disabled" />
          <Input aria-label="Error" defaultValue="Error state" error=" " />
          <Textarea rows={3} placeholder="Textarea" />
          <Select aria-label="Native select" value="b" onChange={() => {}}><option value="a">Native select A</option><option value="b">Native select B</option></Select>
          <Select aria-label="Custom select" value={s} onChange={(e) => setS(e.target.value)}><option value="a">Custom Select A</option><option value="b">Custom Select B</option><option value="c">Custom Select C</option></Select>
        </div>
      </Shot>
    );
  },
};

export const Segtabs: S = {
  name: 'segtabs',
  render: () => {
    const [a, setA] = useState('one'); const [p, setP] = useState('30');
    return (
      <Shot>
        <Row label="SegTabs"><SegmentedControl label="tabs" value={a} onChange={setA} options={[{ value: 'one', label: 'Сводка' }, { value: 'two', label: 'Клиенты' }, { value: 'three', label: 'Настройки' }]} /></Row>
        <Row label="PeriodSwitch"><SegmentedControl label="period" value={p} onChange={setP} options={[{ value: '7', label: '7 дн' }, { value: '30', label: '30 дн' }, { value: '90', label: '90 дн' }]} /></Row>
      </Shot>
    );
  },
};

export const Inlineedit: S = {
  name: 'inlineedit',
  render: () => {
    const [v, setV] = useState('Название бота');
    return (
      <Shot>
        <div style={{ width: 'min(420px, 100%)', display: 'grid', gap: 20 }}>
          <div><div style={{ fontSize: 11, opacity: 0.55, marginBottom: 6 }}>view</div><InlineEdit value={v} onSave={setV} label="Название" /></div>
          <div><div style={{ fontSize: 11, opacity: 0.55, marginBottom: 6 }}>edit</div><InlineEdit value="Редактируемое имя" onSave={() => {}} label="Название" defaultEditing /></div>
        </div>
      </Shot>
    );
  },
};

export const Multipicker: S = {
  name: 'multipicker',
  render: () => {
    const [v, setV] = useState(['a', 'c']);
    return <Shot><div style={{ width: 'min(420px, 100%)' }}><MultiSelect label="Выбор" layout="chips-above" addLabel="Добавить" value={v} onChange={setV} options={[{ value: 'a', label: 'Telegram' }, { value: 'b', label: 'ВКонтакте' }, { value: 'c', label: 'MAX' }, { value: 'd', label: 'Instagram' }]} /></div></Shot>;
  },
};

export const Datefield: S = {
  name: 'datefield',
  render: () => {
    const [d, setD] = useState('2026-12-09'); const [t, setT] = useState('14:30'); const [dt, setDt] = useState('2026-12-09T14:30');
    return <Shot><div style={{ width: 'min(320px, 100%)', display: 'grid', gap: 14 }}><DateField locale="ru" aria-label="Date" value={d} onChange={setD} /><DateField locale="ru" aria-label="Time" mode="time" value={t} onChange={setT} /><DateField locale="ru" aria-label="Date and time" mode="datetime-local" value={dt} onChange={setDt} /></div></Shot>;
  },
};

export const SwitchStory: S = {
  name: 'switch',
  render: () => {
    const [a, setA] = useState(true); const [b, setB] = useState(false);
    return (
      <Shot>
        <div style={{ width: 'min(460px, 100%)' }}>
          <Row label="Switch"><Switch label="a" checked={a} onChange={setA} /><Switch label="b" checked={b} onChange={setB} /><Switch label="c" checked disabled onChange={() => {}} /><Switch label="d" checked={false} disabled onChange={() => {}} /></Row>
          <Section>
            <Cell after={<Switch inline label="Автоответ" checked={a} onChange={setA} />} subtitle="Отвечать клиентам вне рабочих часов">Автоответ</Cell>
            <Cell after={<Switch inline label="Уведомления" checked={b} onChange={setB} />}>Уведомления</Cell>
          </Section>
        </div>
      </Shot>
    );
  },
};

export const SkeletonStory: S = {
  name: 'skeleton',
  render: () => (
    <Shot><div style={{ width: 'min(520px, 100%)', display: 'grid', gap: 16 }}>
      <Skeleton width="60%" height="16px" /><Skeleton width="100%" height="44px" radius="12px" /><SkeletonCards count={1} /><SkeletonList rows={3} />
    </div></Shot>
  ),
};

export const PlaceholderStory: S = {
  name: 'placeholder',
  render: () => (
    <Shot><div style={{ display: 'grid', gap: 24, width: 'min(560px, 100%)' }}>
      <Placeholder icon="plus" title="Пока ничего нет" description="Создайте первого бота, чтобы начать." action={<Button>Создать бота</Button>} />
      <Placeholder title="Нет клиентов" description="Клиенты появятся после первого диалога." example="Например: «Привет»" action={<Button>Подключить канал</Button>} />
    </div></Shot>
  ),
};

export const ChoiceWheelsBannerStory: S = {
  name: 'selectable cells, date wheels, banner',
  render: () => (
    <Shot><div style={{ display: 'grid', gap: 18, width: 'min(420px, 100%)', padding: '0 16px' }}>
      <Banner title="Pinned message" onDismiss={() => {}}>Release notes for 0.17</Banner>
      <Section header="Who can see"><Cell selected={false} onClick={() => {}}>Everybody</Cell><Cell selected onClick={() => {}}>My contacts</Cell><Cell selected={false} onClick={() => {}}>Nobody</Cell></Section>
      <Section header="Notify about"><Cell selected multiple onClick={() => {}}>Messages</Cell><Cell selected={false} multiple onClick={() => {}}>Mentions</Cell></Section>
      <DateWheels label="Date" value="2026-12-24" onChange={() => {}} locale="en" />
    </div></Shot>
  ),
};

export const AlertStory: S = {
  name: 'alert',
  render: () => (
    <Shot><div style={{ width: 'min(560px, 100%)', display: 'grid', gap: 10 }}>
      {(['info', 'success', 'warning', 'error'] as const).map((v) => <Alert key={v} tone={v}>Это сообщение варианта {v}</Alert>)}
      <Alert tone="info" action={<Button variant="plain" size="s">Обновить</Button>}>Доступна новая версия</Alert>
    </div></Shot>
  ),
};

export const ModalStory: S = {
  name: 'modal',
  render: () => (
    <><Behind /><Modal open title="Заголовок окна" onClose={() => {}} actions={<><Button variant="tinted">Отмена</Button><Button>Сохранить</Button></>}>
      <p>Содержимое модального окна. Текст описания и поля формы.</p><Input aria-label="Поле" placeholder="Поле" />
    </Modal></>
  ),
};

export const ModalSheetOnPhone: S = {
  name: 'modal sheet on phone',
  render: () => (
    <><Behind /><Modal open sheetOnPhone size="l" title="Категории" onClose={() => {}} actions={<><Button variant="tinted">Отмена</Button><Button>Готово</Button></>}>
      <p>On a phone this docks to the bottom as a sheet; on desktop it stays centred.</p><Input aria-label="Поле" placeholder="Поле" />
    </Modal></>
  ),
};

export const Dialogs: S = {
  name: 'dialogs',
  render: () => {
    useEffect(() => { void dialog.confirm('Это действие нельзя отменить.', { title: 'Удалить бота?', destructive: true, okLabel: 'Удалить', cancelLabel: 'Отмена' }); }, []);
    return <Behind />;
  },
};

export const ToastStory: S = {
  name: 'toast',
  render: () => {
    useEffect(() => {
      toast.success('Изменения сохранены'); toast.error('Не удалось отправить'); toast.info('Бот запущен');
      toast({ text: 'Новая версия', tone: 'info', duration: 0, action: { label: 'Обновить', onClick() {} } });
    }, []);
    return <Behind />;
  },
};

export const TooltipStory: S = {
  name: 'tooltip',
  render: () => <div style={{ padding: '80px 120px', background: 'var(--tg-secondary-bg)', minHeight: '100vh' }}><Tooltip text="Подсказка к кнопке"><Button id="tt" variant="tinted">Наведи</Button></Tooltip></div>,
};

export const MenuStory: S = {
  name: 'menu',
  render: () => (
    <div style={{ padding: '20px 24px', minHeight: 260, background: 'var(--tg-secondary-bg)' }}>
      <Menu label="Действия" trigger={(p) => <Button variant="tinted" {...p}>Действия</Button>}
        items={[{ label: 'Редактировать', icon: 'check', kbd: 'E', onSelect() {} }, { label: 'Дублировать', onSelect() {} }, { divider: true }, { label: 'Удалить', destructive: true, onSelect() {} }, { label: 'Недоступно', disabled: true, onSelect() {} }]} />
    </div>
  ),
};

export const DrawerStory: S = {
  name: 'drawer',
  render: () => (
    <><Behind /><Drawer open title="Панель" onClose={() => {}} footer={<Button>Применить</Button>}><p>Содержимое панели.</p><Input aria-label="Поле" placeholder="Поле" /></Drawer></>
  ),
};

export const Iconbutton: S = {
  name: 'iconbutton',
  render: () => (
    <Shot><Row label="IconButton md / lg / round / danger / disabled">
      <IconButton label="a" icon="plus" /><IconButton label="b" icon="plus" size={26} /><IconButton label="c" icon="check" /><IconButton label="d" icon="close" tone="danger" /><IconButton label="e" icon="plus" disabled />
    </Row></Shot>
  ),
};

export const SectionStory: S = {
  name: 'section',
  render: () => (
    <Shot><div style={{ width: 'min(560px, 100%)', display: 'grid', gap: 16 }}>
      <Section header="Заголовок секции" footer="Пояснение под секцией"><div style={{ padding: 16 }}>Содержимое карточки</div></Section>
      <Card><div style={{ padding: 16 }}>Просто .card</div></Card>
    </div></Shot>
  ),
};

export const SidebarStory: S = {
  name: 'sidebar',
  render: () => {
    const [nav, setNav] = useState('dash');
    return (
      <AppShell
        sidebar={<Sidebar variant="rail" value={nav} onChange={setNav} header={<Avatar name="Retensy" size={36} />}
          searchHint="Ctrl K" search={<Input aria-label="Поиск по кабинету" placeholder="Поиск по кабинету" />}
          groups={[
            { value: 'ai', label: 'Обзор', icon: 'home', items: [{ value: 'dash', label: 'Обзор', icon: 'home' }, { value: 'chats', label: 'Диалоги', icon: 'chat', badge: 12 }, { value: 'clients', label: 'Клиенты', icon: 'user' }] },
            { value: 'acc', label: 'Аккаунт', icon: 'settings', items: [{ value: 'billing', label: 'Тариф', icon: 'wallet' }, { value: 'settings', label: 'Настройки', icon: 'settings' }] },
          ]}
          railFooter={<IconButton icon="info" label="Помощь" />}
          footer={<Alert tone="info">Новости: Telegram, MAX</Alert>} />}>
        <div style={{ padding: 24 }}>
          <h1 style={{ margin: '0 0 16px' }}>Обзор</h1>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, marginBottom: 16 }}>
            {[['Клиенты', '1 248'], ['Диалоги', '3 902'], ['Выручка', '84 300']].map(([a, b]) => <Card key={a}><div style={{ padding: 16 }}><div style={{ opacity: 0.6, fontSize: 13 }}>{a}</div><div style={{ fontSize: 26, fontWeight: 700 }}>{b}</div></div></Card>)}
          </div>
          <Section header="Последние события"><div style={{ padding: 16 }}>Новый клиент подключил бота</div></Section>
          <Alert tone="info">Пробный период заканчивается через 3 дня</Alert>
          <div style={{ marginTop: 16 }}><Button>Создать бота</Button></div>
        </div>
      </AppShell>
    );
  },
};
