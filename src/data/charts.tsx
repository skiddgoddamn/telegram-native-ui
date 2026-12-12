'use client';
import { useEffect, useId, useRef, useState, type PointerEvent } from 'react';
import { cx } from '../components/util';
import { SegmentedControl, type Option } from '../components/primitives';

const SERIES = ['accent', 'green', 'danger', 'hint'] as const;
const W = 320;
const at = <T,>(a: readonly T[], i: number): T => a[i] as T;

function path(pts: ReadonlyArray<readonly [number, number]>, smooth = false): string {
  if (!smooth) return pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join('');
  // Horizontal-tangent cubic between neighbours: rounded, but never overshoots below a low point or above a peak.
  return pts.map((p, i) => {
    const prev = pts[i - 1];
    if (!prev) return `M${p[0].toFixed(1)},${p[1].toFixed(1)}`;
    const mx = ((prev[0] + p[0]) / 2).toFixed(1);
    return `C${mx},${prev[1].toFixed(1)} ${mx},${p[1].toFixed(1)} ${p[0].toFixed(1)},${p[1].toFixed(1)}`;
  }).join('');
}

/** Tiny inline trend line. Decorative unless `label` is given. */
export function Sparkline({ data, tone = 'accent', area = true, label, className }: { data: number[]; tone?: (typeof SERIES)[number]; area?: boolean; label?: string; className?: string }) {
  if (!data.length) return null;
  const h = 36, pad = 2, min = Math.min(...data), span = Math.max(...data) - min || 1;
  const step = data.length > 1 ? (W - pad * 2) / (data.length - 1) : 0;
  const pts = data.map((v, i) => [pad + i * step, pad + (1 - (v - min) / span) * (h - pad * 2)] as const);
  const line = path(pts);
  return (
    <svg className={cx('tnu-spark', `tnu-tone-${tone}`, className)} viewBox={`0 0 ${W} ${h}`} preserveAspectRatio="none" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {area && <path className="tnu-chart__fill" d={`${line}L${at(pts, pts.length - 1)[0].toFixed(1)},${h}L${at(pts, 0)[0].toFixed(1)},${h}Z`} />}
      <path className="tnu-chart__line" d={line} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export interface ChartSeries { key: string; label?: string; /** `right` plots the series against its own scale and shows its max on the right edge (e.g. spend next to revenue). */ axis?: 'left' | 'right'; /** Fill the area under the line. Default true; set false on secondary series so several do not overlap. */ fill?: boolean; /** `bar` draws columns instead of a line (good for daily totals); several bar series sit side by side. Default `area`. */ kind?: 'area' | 'bar'; /** Round the line between points (area series only). */ smooth?: boolean }

/** Area/line chart for one or more series; it re-measures its own width so text and strokes keep their size on wide screens. Pointer (or touch) shows a readout; the SVG carries a text summary for screen readers. */
export function AreaChart({ data, xKey, series, height = 200, format = (v) => v.toLocaleString(), formatRight, periods, period, onPeriodChange, label, className }: {
  data: Array<Record<string, number | string>>; xKey: string; series: ChartSeries[]; height?: number; format?: (v: number) => string; /** Formatter for series on the right axis (defaults to `format`). */ formatRight?: (v: number) => string; /** Period/granularity toggle shown above the chart (e.g. day / week / month); controlled with `period` and `onPeriodChange`. */ periods?: Option<string>[]; period?: string; onPeriodChange?: (v: string) => void; label: string; className?: string;
}) {
  const uid = useId();
  const box = useRef<SVGSVGElement>(null);
  const [W, setW] = useState(320);
  useEffect(() => {
    const el = box.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(([e]) => { const cw = Math.round(e?.contentRect.width ?? 0); if (cw >= 120) setW(cw); });
    ro.observe(el); return () => ro.disconnect();
  }, []);
  const [active, setActive] = useState<number | null>(null);
  if (!data.length || !series.length) return null;
  const top = 8, bottom = 22, left = 4, right = 4, h = height;
  const scale = (axis: 'left' | 'right') => {
    const vals = series.filter((s) => (s.axis ?? 'left') === axis).flatMap((s) => data.map((d) => Number(d[s.key]) || 0));
    const max = Math.max(...vals, 1), min = Math.min(0, ...vals);
    return { max, min, span: max - min };
  };
  const sl = scale('left'), sr = scale('right');
  const hasRight = series.some((s) => s.axis === 'right');
  const fmtR = formatRight ?? format;
  const bars = series.filter((s) => s.kind === 'bar');
  // With bars every point owns a band and is drawn in its middle; without, points sit on the edges as before.
  const step = bars.length ? (W - left - right) / data.length : data.length > 1 ? (W - left - right) / (data.length - 1) : 0;
  const x = (i: number) => left + (bars.length ? (i + 0.5) * step : i * step);
  const y = (v: number, a: 'left' | 'right' = 'left') => { const sc = a === 'right' ? sr : sl; return top + (1 - (v - sc.min) / sc.span) * (h - top - bottom); };
  const lines = series.map((s) => data.map((d, i) => [x(i), y(Number(d[s.key]) || 0, s.axis)] as const));
  const ticks = [0, 0.5, 1].map((t) => top + t * (h - top - bottom));
  const labelEvery = Math.max(1, Math.ceil(data.length / 6));
  const move = (e: PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setActive(Math.min(data.length - 1, Math.max(0, Math.round(((e.clientX - r.left) / r.width * W - left) / (step || 1) - (bars.length ? 0.5 : 0)))));
  };
  const first = at(data, 0), last = at(data, data.length - 1);
  const summary = `${label}. ${series.map((s) => `${s.label ?? s.key}: ${format(Number(first[s.key]))} to ${format(Number(last[s.key]))}`).join('; ')}.`;
  return (
    <figure className={cx('tnu-areachart', className)}>
      {periods && period !== undefined && onPeriodChange && <div className="tnu-areachart__periods"><SegmentedControl options={periods} value={period} onChange={onPeriodChange} label={`${label}: period`} /></div>}
      <p className="tnu-areachart__read" aria-hidden="true">
        {active === null ? ' ' : <><span className="tnu-areachart__x">{String(at(data, active)[xKey])}</span>{series.map((s, i) => <span key={s.key} className={`tnu-tone-${SERIES[i % 4]}`}><i className="tnu-areachart__dot" />{(s.axis === 'right' ? fmtR : format)(Number(at(data, active)[s.key]))}</span>)}</>}
      </p>
      <svg ref={box} viewBox={`0 0 ${W} ${h}`} role="img" aria-label={summary} onPointerMove={move} onPointerDown={move} onPointerLeave={() => setActive(null)}>
        {ticks.map((t) => <line key={t} className="tnu-chart__grid" x1={0} x2={W} y1={t} y2={t} />)}
        {series.map((s, si) => {
          const bi = bars.indexOf(s), bw = Math.min(step * 0.72, 18) / Math.max(bars.length, 1);
          return (
            <g key={s.key} className={`tnu-tone-${SERIES[si % 4]}`}>
              {s.kind === 'bar' ? data.map((d, i) => {
                const v = Number(d[s.key]) || 0, y0 = y(0, s.axis), yv = y(v, s.axis);
                return v > 0 && <rect key={i} className={cx('tnu-chart__bar', active === i && 'tnu-chart__bar--on')} x={x(i) - (bw * bars.length) / 2 + bi * bw + 0.5} y={yv} width={Math.max(bw - 1, 1)} height={Math.max(y0 - yv, 1)} rx={Math.min(3, bw / 2)} />;
              }) : <>
                <defs><linearGradient id={`${uid}${si}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" className="tnu-chart__stop" /><stop offset="1" className="tnu-chart__stop tnu-chart__stop--end" /></linearGradient></defs>
                {s.fill !== false && <path d={`${path(at(lines, si), s.smooth)}L${x(data.length - 1).toFixed(1)},${y(0, s.axis).toFixed(1)}L${x(0).toFixed(1)},${y(0, s.axis).toFixed(1)}Z`} fill={`url(#${uid}${si})`} />}
                <path className="tnu-chart__line" d={path(at(lines, si), s.smooth)} />
              </>}
              {active !== null && (s.kind === 'bar' ? null : <circle className="tnu-chart__point" cx={at(at(lines, si), active)[0]} cy={at(at(lines, si), active)[1]} r={4} />)}
            </g>
          );
        })}
        {hasRight && <><text className="tnu-chart__tick" x={left} y={top + 10} textAnchor="start">{format(sl.max)}</text><text className="tnu-chart__tick" x={W - right} y={top + 10} textAnchor="end">{fmtR(sr.max)}</text></>}
        {active !== null && <line className="tnu-chart__cursor" x1={x(active)} x2={x(active)} y1={top} y2={h - bottom} />}
        {data.map((d, i) => i % labelEvery === 0 && <text key={i} className="tnu-chart__tick" x={x(i)} y={h - 6} textAnchor={x(i) < left + 14 ? 'start' : x(i) > W - right - 14 ? 'end' : 'middle'}>{String(d[xKey])}</text>)}
      </svg>
      {series.length > 1 && <figcaption className="tnu-areachart__legend">{series.map((s, i) => <span key={s.key} className={`tnu-tone-${SERIES[i % 4]}`}><i className="tnu-areachart__dot" />{s.label ?? s.key}</span>)}</figcaption>}
    </figure>
  );
}

export interface FunnelStep { label: string; value: number; /** Replaces the automatic "% of the first stage" (e.g. step-to-step conversion). */ conversion?: string; /** Small second line under the label, e.g. average time on the stage. */ note?: string }
/** Conversion funnel: one SVG bar per stage scaled to the largest, with % of the first stage. */
export function Funnel({ steps, className }: { steps: FunnelStep[]; className?: string }) {
  const max = Math.max(...steps.map((s) => s.value), 1), first = steps[0]?.value || 1;
  return (
    <ol className={cx('tnu-funnel', className)}>
      {steps.map((s, i) => (
        <li key={s.label}>
          <p className="tnu-funnel__row"><span>{s.label}</span><span className="tnu-funnel__val">{s.value.toLocaleString()}{s.conversion ? ` · ${s.conversion}` : i > 0 && ` · ${Math.round((s.value / first) * 100)}%`}</span></p>
          {s.note && <p className="tnu-funnel__note">{s.note}</p>}
          <svg viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden="true"><rect className="tnu-funnel__track" width="100" height="8" rx="4" /><rect className="tnu-funnel__bar" width={Math.max((s.value / max) * 100, 2)} height="8" rx="4" /></svg>
        </li>
      ))}
    </ol>
  );
}
