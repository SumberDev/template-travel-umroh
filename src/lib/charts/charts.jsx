/**
 * Grafik SVG/HTML buatan sendiri. Warna dari token --c1..--c5 (terang & gelap sudah diatur di app.css).
 * Semua label datang dari pemanggil (sudah lewat i18n).
 */
import { useState } from 'react';

export const col = (/** @type {number | string} */ n) => `var(--c${n})`;

/** Garis mini tanpa sumbu untuk KPI dan tabel. */
export function Sparkline({ data, color = 1, width = 96, height = 30, label }) {
	const max = Math.max(...data);
	const min = Math.min(...data);
	const span = Math.max(1, max - min);
	const pts = data.map((v, i) => [(i / (data.length - 1)) * (width - 6) + 3, height - 4 - ((v - min) / span) * (height - 8)]);
	const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
	const last = pts[pts.length - 1];
	return (
		<svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} role="img" aria-label={label} className="shrink-0 overflow-visible">
			<path d={`${d} L${last[0]} ${height} L${pts[0][0]} ${height} Z`} fill={col(color)} opacity="0.12" />
			<path d={d} fill="none" stroke={col(color)} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
			<circle cx={last[0]} cy={last[1]} r="2.4" fill={col(color)} />
		</svg>
	);
}

const W = 640;
/** Area/garis dengan pembanding periode lalu + tooltip. data: [{label, cur, prev}] */
export function AreaCompare({ data, names, height = 230, ariaLabel }) {
	const [hover, setHover] = useState(/** @type {number | null} */ (null));
	const pad = { t: 14, r: 10, b: 26, l: 30 };
	const iw = W - pad.l - pad.r;
	const ih = height - pad.t - pad.b;
	const max = Math.ceil(Math.max(...data.flatMap((d) => [d.cur, d.prev])) / 5) * 5;
	const x = (/** @type {number} */ i) => pad.l + (i / (data.length - 1)) * iw;
	const y = (/** @type {number} */ v) => pad.t + ih - (v / max) * ih;
	const line = (/** @type {'cur'|'prev'} */ k) => data.map((d, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(d[k]).toFixed(1)}`).join(' ');
	const onMove = (/** @type {import('react').PointerEvent<SVGRectElement>} */ e) => {
		const r = e.currentTarget.getBoundingClientRect();
		const f = (e.clientX - r.left) / r.width;
		setHover(Math.max(0, Math.min(data.length - 1, Math.round(f * (data.length - 1)))));
	};
	const h = hover == null ? null : data[hover];
	return (
		<div>
			<svg viewBox={`0 0 ${W} ${height}`} className="h-auto w-full select-none" role="img" aria-label={ariaLabel}>
				{[0, 0.5, 1].map((f) => (
					<g key={f}>
						<line x1={pad.l} x2={W - pad.r} y1={y(max * f)} y2={y(max * f)} stroke="var(--grid)" strokeDasharray={f ? '3 5' : undefined} />
						<text x={pad.l - 6} y={y(max * f)} dy="0.32em" textAnchor="end" className="fill-muted text-[11px]">
							{Math.round(max * f)}
						</text>
					</g>
				))}
				<path d={`${line('cur')} L${x(data.length - 1)} ${y(0)} L${x(0)} ${y(0)} Z`} fill={col(1)} opacity="0.14" />
				<path d={line('prev')} fill="none" stroke={col(5)} strokeWidth="1.6" strokeDasharray="4 4" />
				<path d={line('cur')} fill="none" stroke={col(1)} strokeWidth="2.4" strokeLinejoin="round" />
				{data.map((d, i) =>
					i % 2 === 0 ? (
						<text key={d.label} x={x(i)} y={height - 7} textAnchor="middle" className="fill-muted text-[11px]">
							{d.label}
						</text>
					) : null
				)}
				{h && hover != null && (
					<g>
						<line x1={x(hover)} x2={x(hover)} y1={pad.t} y2={pad.t + ih} stroke="var(--muted)" strokeDasharray="2 3" />
						<circle cx={x(hover)} cy={y(h.cur)} r="4.5" fill={col(1)} stroke="var(--surface)" strokeWidth="2" />
						<circle cx={x(hover)} cy={y(h.prev)} r="3.5" fill={col(5)} stroke="var(--surface)" strokeWidth="2" />
					</g>
				)}
				<rect x={pad.l} y={pad.t} width={iw} height={ih} fill="transparent" onPointerMove={onMove} onPointerDown={onMove} onPointerLeave={() => setHover(null)} />
			</svg>
			<div className="mt-1 flex min-h-5 flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
				<span className="inline-flex items-center gap-1.5">
					<span className="h-0.5 w-4 rounded" style={{ background: col(1) }}></span>
					{names.cur}
					{h && <b className="text-fg tabular-nums">{h.cur}</b>}
				</span>
				<span className="inline-flex items-center gap-1.5">
					<span className="h-0.5 w-4 rounded border-t-2 border-dashed" style={{ borderColor: col(5) }}></span>
					{names.prev}
					{h && <b className="text-fg tabular-nums">{h.prev}</b>}
				</span>
				{h && <span className="ml-auto tabular-nums">{h.label}</span>}
			</div>
		</div>
	);
}

/** Batang horizontal berperingkat. rows: [{label, value, color?}] */
export function HBars({ rows, format = (v) => String(v), ariaLabel }) {
	const max = Math.max(1, ...rows.map((r) => r.value));
	return (
		<ul className="grid grid-cols-1 gap-3" role="list" aria-label={ariaLabel}>
			{rows.map((r) => (
				<li key={r.label} className="grid grid-cols-[minmax(0,7.5rem)_1fr_auto] items-center gap-3 text-sm">
					<span className="truncate text-fg">{r.label}</span>
					<span className="h-2.5 rounded-sm bg-surface-2">
						<span className="block h-full rounded-sm" style={{ width: `${(r.value / max) * 100}%`, background: col(r.color ?? 1) }}></span>
					</span>
					<span className="text-right text-xs font-semibold text-fg tabular-nums">{format(r.value)}</span>
				</li>
			))}
		</ul>
	);
}

/** Donat dengan legenda. data: [{label, value, color}] */
export function Donut({ data, centerValue, centerLabel, size = 132, ariaLabel }) {
	const [hover, setHover] = useState(/** @type {number | null} */ (null));
	const total = data.reduce((s, d) => s + d.value, 0) || 1;
	const r = 46;
	const c = 2 * Math.PI * r;
	let acc = 0;
	return (
		<div className="flex flex-wrap items-center gap-x-5 gap-y-3">
			<svg viewBox="0 0 120 120" width={size} height={size} role="img" aria-label={ariaLabel} className="shrink-0 -rotate-90">
				<circle cx="60" cy="60" r={r} fill="none" stroke="var(--surface-2)" strokeWidth="14" />
				{data.map((d, i) => {
					const len = (d.value / total) * c;
					const el = (
						<circle
							key={d.label}
							cx="60"
							cy="60"
							r={r}
							fill="none"
							stroke={col(d.color)}
							strokeWidth={hover === i ? 17 : 14}
							strokeDasharray={`${Math.max(0, len - 1.5)} ${c}`}
							strokeDashoffset={-acc}
							opacity={hover == null || hover === i ? 1 : 0.4}
							onPointerEnter={() => setHover(i)}
							onPointerLeave={() => setHover(null)}
						/>
					);
					acc += len;
					return el;
				})}
				<g transform="rotate(90 60 60)" className="pointer-events-none">
					<text x="60" y="58" textAnchor="middle" className="fill-fg font-display text-[24px] font-semibold tabular-nums">
						{hover == null ? centerValue : data[hover].value}
					</text>
					<text x="60" y="73" textAnchor="middle" className="fill-muted text-[8px]">
						{hover == null ? centerLabel : data[hover].label}
					</text>
				</g>
			</svg>
			<ul className="grid min-w-[8rem] flex-1 grid-cols-1 gap-1.5 text-xs">
				{data.map((d, i) => (
					<li key={d.label} className="flex items-center gap-2" onPointerEnter={() => setHover(i)} onPointerLeave={() => setHover(null)}>
						<span className="size-2.5 shrink-0 rounded-sm" style={{ background: col(d.color) }}></span>
						<span className="min-w-0 flex-1 truncate text-muted">{d.label}</span>
						<b className="text-fg tabular-nums">{d.value}</b>
					</li>
				))}
			</ul>
		</div>
	);
}

/** Gauge setengah lingkaran. */
export function Gauge({ value, max, label, sub, ariaLabel }) {
	const f = Math.max(0, Math.min(1, value / max));
	const r = 70;
	const len = Math.PI * r;
	return (
		<div className="text-center">
			<svg viewBox="0 0 180 108" className="mx-auto w-full max-w-[15rem]" role="img" aria-label={ariaLabel}>
				<path d="M20 90 A70 70 0 0 1 160 90" fill="none" stroke="var(--surface-2)" strokeWidth="14" strokeLinecap="round" />
				<path d="M20 90 A70 70 0 0 1 160 90" fill="none" stroke={col(1)} strokeWidth="14" strokeLinecap="round" strokeDasharray={`${len * f} ${len}`} />
				{[0.25, 0.5, 0.75].map((t) => {
					const a = Math.PI * (1 - t);
					return <line key={t} x1={90 + Math.cos(a) * 58} y1={90 - Math.sin(a) * 58} x2={90 + Math.cos(a) * 64} y2={90 - Math.sin(a) * 64} stroke="var(--muted)" strokeWidth="1" />;
				})}
				<text x="90" y="82" textAnchor="middle" className="fill-fg font-display text-[34px] font-semibold tabular-nums">
					{value}
				</text>
				<text x="90" y="100" textAnchor="middle" className="fill-muted text-[10px]">
					{label}
				</text>
			</svg>
			{sub && <p className="mt-0.5 text-xs text-muted tabular-nums">{sub}</p>}
		</div>
	);
}

/** Corong bertahap. steps: [{label, value}] */
export function Funnel({ steps, ariaLabel }) {
	const max = Math.max(1, steps[0]?.value ?? 1);
	return (
		<ol className="grid grid-cols-1 gap-1.5" aria-label={ariaLabel}>
			{steps.map((s, i) => {
				const w = Math.max(6, (s.value / max) * 74);
				const next = steps[i + 1];
				return (
					<li key={s.label} className="grid grid-cols-[5.5rem_1fr] items-center gap-3 text-xs sm:grid-cols-[6.5rem_1fr]">
						<span className="truncate text-muted">{s.label}</span>
						<span className="flex h-7 items-center gap-2">
							<span className="h-full rounded-[4px]" style={{ width: `${w}%`, background: col(i === steps.length - 1 ? 2 : 1), opacity: 1 - i * 0.12 }}></span>
							<b className="text-sm text-fg tabular-nums">{s.value}</b>
							{next && <span className="text-[10px] text-muted tabular-nums">{`${Math.round((next.value / s.value) * 100)}%`}</span>}
						</span>
					</li>
				);
			})}
		</ol>
	);
}

/** Batang tersegmen satu baris + legenda. segments: [{label, value, color}] */
export function SegBar({ segments, ariaLabel }) {
	const total = segments.reduce((s, x) => s + x.value, 0) || 1;
	return (
		<div role="img" aria-label={ariaLabel}>
			<div className="flex h-3 w-full gap-0.5 overflow-hidden rounded-[3px]">
				{segments.map((s) => (
					<span key={s.label} style={{ width: `${(s.value / total) * 100}%`, background: col(s.color) }} className="block h-full min-w-[3px]"></span>
				))}
			</div>
			<ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
				{segments.map((s) => (
					<li key={s.label} className="inline-flex items-center gap-1.5">
						<span className="size-2 rounded-sm" style={{ background: col(s.color) }}></span>
						{s.label}
						<b className="text-fg tabular-nums">{s.value}</b>
					</li>
				))}
			</ul>
		</div>
	);
}

/** Kolom batang mini (vertikal) dengan label di bawah. data: [{label, value}] */
export function MiniColumns({ data, color = 1, format = (v) => String(v), ariaLabel }) {
	const max = Math.max(1, ...data.map((d) => d.value));
	return (
		<div className="flex h-28 items-end gap-1.5" role="img" aria-label={ariaLabel}>
			{data.map((d) => (
				<div key={d.label} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1" title={`${d.label}: ${format(d.value)}`}>
					<span className="text-[10px] font-semibold text-fg tabular-nums">{format(d.value)}</span>
					<span className="w-full rounded-t-[3px]" style={{ height: `${Math.max(4, (d.value / max) * 100)}%`, background: col(color) }}></span>
					<span className="w-full truncate text-center text-[10px] text-muted">{d.label}</span>
				</div>
			))}
		</div>
	);
}
