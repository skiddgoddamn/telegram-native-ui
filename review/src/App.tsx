import { useEffect, useState } from 'react';
import { AppRoot } from '../../src';
import { REGISTRY } from '../variants/registry';

type Choice = { component: string; choice: 'A' | 'B' | 'C'; comment: string; ts: string };
const KEYS = ['A', 'B', 'C'] as const;

export function App() {
  const [i, setI] = useState(0);
  const [dark, setDark] = useState(false);
  const [desk, setDesk] = useState(() => localStorage.getItem('rv-mode') === 'desktop');
  const setMode = (d: boolean) => { setDesk(d); localStorage.setItem('rv-mode', d ? 'desktop' : 'phone'); };
  const [saved, setSaved] = useState<Record<string, Choice>>({});
  const [comment, setComment] = useState('');
  const [loaded, setLoaded] = useState(false);
  const total = REGISTRY.length;
  const cur = REGISTRY[i]!;

  useEffect(() => {
    fetch('/api/choices').then((r) => r.json()).then((l: Choice[]) => {
      const m: Record<string, Choice> = {}; l.forEach((c) => { m[c.component] = c; });
      setSaved(m);
      const first = REGISTRY.findIndex((c) => !m[c.id]);
      setI(first === -1 ? 0 : first); setLoaded(true);
    });
  }, []);
  useEffect(() => { setComment(saved[cur.id]?.comment ?? ''); }, [i, loaded]); // eslint-disable-line react-hooks/exhaustive-deps

  const save = async (choice: 'A' | 'B' | 'C', c = comment) => {
    const body = { component: cur.id, choice, comment: c };
    setSaved((s) => ({ ...s, [cur.id]: { ...body, ts: new Date().toISOString() } }));
    await fetch('/api/choice', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
  };
  const inBatch = REGISTRY.filter((e) => e.batch === cur.batch);
  const done = inBatch.filter((e) => saved[e.id]).length;
  const totalB = inBatch.length;
  const posB = inBatch.indexOf(cur) + 1;
  const pick = saved[cur.id]?.choice as "A" | "B" | "C";

  return (
    <div className={'rv-app' + (dark ? ' rv-app--dark' : '')}>
      <header className="rv-top">
        <div className="rv-title"><b>{cur.title}</b><span>{cur.hint}</span></div>
        <div className="rv-progress"><span>{cur.batch === 3 ? 'Refine' : cur.batch === 4 ? 'Batch 3' : 'Batch ' + cur.batch}: {posB}/{totalB}</span><i><b style={{ width: `${(done / totalB) * 100}%` }} /></i><span>{done} chosen</span></div>
        <div className="rv-seg" role="group" aria-label="View"><button className={desk ? '' : 'on'} onClick={() => setMode(false)}>Phone 390</button><button className={desk ? 'on' : ''} onClick={() => setMode(true)}>Desktop</button></div>
        <button className="rv-toggle" onClick={() => setDark(!dark)}>{dark ? 'Dark' : 'Light'}</button>
      </header>
      <main className={'rv-grid' + (desk ? ' rv-grid--desk' : '')}>
        {cur.variants.map((v, k) => (
          <section key={v.label} className="rv-col">
            <h3>{KEYS[k]} <small>{v.label}{v.current && <em>current kit</em>}</small></h3>
            <div className={desk ? 'rv-desk' : 'rv-phone'}>
              <AppRoot {...(desk ? { platform: 'tdesktop' as const, appearance: 'cabinet' as const } : { platform: 'ios' as const })} scheme={dark ? 'dark' : 'light'} syncBars={false} className="rv-phone__root"><div className={'rv-screen' + (desk ? ' rv-screen--desk' : '')}><v.Comp /></div></AppRoot>
            </div>
            <p className="rv-note">{v.note}</p>
            <button className={'rv-pick' + (pick === KEYS[k] ? ' rv-pick--on' : '')} onClick={() => save(KEYS[k])}>{KEYS[k]}</button>
          </section>
        ))}
      </main>
      <footer className="rv-foot">
        <button onClick={() => setI(Math.max(0, i - 1))} disabled={i === 0}>Back</button>
        <input placeholder="Comment (optional, saved with the next click or on blur)" value={comment} onChange={(e) => setComment(e.target.value)} onBlur={() => pick && save(pick as "A")} />
        <button className="rv-next" onClick={() => { if (pick) save(pick); setI(Math.min(total - 1, i + 1)); }} disabled={i === total - 1}>Next</button>
      </footer>
    </div>
  );
}
