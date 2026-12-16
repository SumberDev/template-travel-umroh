/**
 * Beranda: peta kursi per keberangkatan (klik kursi untuk detail), ringkasan padat, dan grafik status.
 * Tanpa paragraf penjelasan: angka, denah, dan grafik yang berbicara.
 */
import { useState } from 'react';
import { TrendingDown, TrendingUp } from 'lucide-react';
import PageHeader from '../../lib/components/PageHeader.jsx';
import Card from '../../lib/components/Card.jsx';
import Badge from '../../lib/components/Badge.jsx';
import Button from '../../lib/components/Button.jsx';
import AppLink from '../../lib/components/AppLink.jsx';
import Breadcrumb from '../../lib/layout/Breadcrumb.jsx';
import { AreaCompare, Donut, Funnel, Gauge, HBars, Sparkline } from '../../lib/charts/charts.jsx';
import { DEPARTURES, JAMAAH, NEXT_DEPARTURES, PACKAGES, docScore, seatTotals, seatsFor, spark, weeklySeries } from '../../lib/data/dummy.js';
import { formatDate, formatNumber, formatPercent, formatRupiah, formatRupiahShort } from '../../lib/utils/format.js';
import { toast } from '../../lib/stores/toast.js';
import { i18n, t } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';

const TABS = NEXT_DEPARTURES.slice(0, 3);
const SEATS = Object.fromEntries(TABS.map((d) => [d.id, seatsFor(d)]));
const TOTALS = seatTotals();
const WEEKS = weeklySeries();
const PAID_SUM = JAMAAH.reduce((s, j) => s + j.paid, 0);
const DUE_SUM = JAMAAH.reduce((s, j) => s + (j.total - j.paid), 0);
const DOC_OPEN = JAMAAH.filter((j) => docScore(j) < 5).length;
const SEATS_FILLED = DEPARTURES.filter((d) => d.status !== 'arrived' && d.status !== 'departed').reduce((s, d) => s + d.filled, 0);
const SEATS_QUOTA = DEPARTURES.filter((d) => d.status !== 'arrived' && d.status !== 'departed').reduce((s, d) => s + d.quota, 0);
const BY_PKG = PACKAGES.map((p) => ({ code: p.code, value: JAMAAH.filter((j) => j.pkg === p.code).reduce((s, j) => s + j.paid, 0) })).sort((a, b) => b.value - a.value);

const SEAT_STYLE = {
	paid: 'bg-gold text-ink border-transparent',
	part: 'bg-accent text-accent-fg border-transparent',
	hold: 'border-dashed border-muted bg-surface-2 text-fg',
	free: 'border-line bg-transparent text-muted hover:border-primary',
	none: 'invisible'
};

function Seat({ s, active, onPick }) {
	return (
		<button
			type="button"
			disabled={s.status === 'none'}
			onClick={() => onPick(s)}
			aria-pressed={active}
			aria-label={`${s.id}: ${t(`dash.seat.${s.status}`)}${s.name ? `, ${s.name}` : ''}`}
			className={`grid h-10 w-10 place-items-center rounded-t-[10px] rounded-b-[4px] border text-[10px] font-bold tabular-nums transition ${SEAT_STYLE[s.status]} ${active ? 'ring-2 ring-fg ring-offset-2 ring-offset-surface' : ''}`}
		>
			{s.id}
		</button>
	);
}

function Kpi({ label, value, delta, data, good = true, color = 1 }) {
	const up = delta >= 0;
	return (
		<li className="grid grid-cols-[1fr_auto] items-center gap-x-3 py-3 first:pt-0 last:pb-0">
			<div className="min-w-0">
				<p className="text-xs text-muted">{label}</p>
				<p className="font-display truncate text-[1.7rem] leading-tight font-semibold text-fg tabular-nums">{value}</p>
				<p className={`inline-flex items-center gap-1 text-xs font-semibold tabular-nums ${up === good ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
					{up ? <TrendingUp className="size-3.5" aria-hidden="true" /> : <TrendingDown className="size-3.5" aria-hidden="true" />}
					{`${up ? '+' : ''}${formatPercent(delta, i18n.intl)}`}
					<span className="font-normal text-muted">{t('dash.vsLast')}</span>
				</p>
			</div>
			<Sparkline data={data} color={color} label={label} />
		</li>
	);
}

export default function Dashboard() {
	const intl = i18n.intl;
	const [tab, setTab] = useState(TABS[0].id);
	const [picked, setPicked] = useState(/** @type {any} */ (null));
	const dep = TABS.find((d) => d.id === tab) ?? TABS[0];
	const seats = SEATS[dep.id];
	const rows = Array.from({ length: seats.length / 6 }, (_, r) => seats.slice(r * 6, r * 6 + 6));
	const sel = picked && seats.find((s) => s.id === picked.id);
	const queue = [
		['dash.queue.visa', JAMAAH.filter((j) => j.visa !== 'ok' && j.depDate < '2027-02').length, '/dashboard/dokumen'],
		['dash.queue.late', JAMAAH.filter((j) => j.stage === 'late').length, '/dashboard/pembayaran'],
		['dash.queue.mening', JAMAAH.filter((j) => j.mening === 'missing').length, '/dashboard/dokumen'],
		['dash.queue.manifest', DEPARTURES.filter((d) => d.status === 'manifest').length, '/dashboard/keberangkatan']
	];

	return (
		<>
			<title>{`${t('nav.dashboard')} · ${t('brand.name')}`}</title>
			<PageHeader title={t('dash.title')} crumb={<Breadcrumb />} />

			<div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
				<div className="grid grid-cols-1 content-start gap-4 xl:col-span-8">
<Card title={t('dash.seatMap.title')} actions={<span className="text-xs text-muted tabular-nums">{`${dep.filled}/${dep.quota}`}</span>}>
					<div role="tablist" aria-label={t('dash.seatMap.pick')} className="-mt-1 mb-4 flex flex-wrap gap-2">
						{TABS.map((d) => (
							<button
								key={d.id}
								type="button"
								role="tab"
								aria-selected={tab === d.id}
								onClick={() => {
									setTab(d.id);
									setPicked(null);
								}}
								className={`min-h-11 rounded-[10px] border px-3 text-left text-sm transition ${tab === d.id ? 'border-gold bg-primary-soft text-primary-soft-fg' : 'border-line text-muted hover:text-fg'}`}
							>
								<span className="block font-semibold tabular-nums">{formatDate(d.date, 'medium', intl)}</span>
								<span className="block text-[11px]">{`${d.id} · ${t(`landing.schedule.pkg.${d.pkg}`)}`}</span>
							</button>
						))}
					</div>
					<div className="grid grid-cols-1 gap-6 md:grid-cols-[auto_1fr]">
						<div className="mx-auto md:mx-0">
							<div className="stub rounded-[22px_22px_10px_10px] border border-line bg-surface-2/50 px-3 pt-4 pb-3 [--stub-x:50%]">
								<div className="mx-auto mb-3 grid w-fit grid-cols-[1.5rem_repeat(3,2.5rem)_1rem_repeat(3,2.5rem)] items-center gap-x-1 text-center text-[10px] font-semibold text-muted">
									<span></span>
									{['A', 'B', 'C'].map((l) => (
										<span key={l}>{l}</span>
									))}
									<span></span>
									{['D', 'E', 'F'].map((l) => (
										<span key={l}>{l}</span>
									))}
								</div>
								<div className="grid gap-1">
									{rows.map((r, ri) => (
										<div key={ri} className="mx-auto grid w-fit grid-cols-[1.5rem_repeat(3,2.5rem)_1rem_repeat(3,2.5rem)] items-center gap-x-1">
											<span className="text-[10px] text-muted tabular-nums">{21 + ri}</span>
											{r.slice(0, 3).map((s) => (
												<Seat key={s.id} s={s} active={sel?.id === s.id} onPick={setPicked} />
											))}
											<span></span>
											{r.slice(3).map((s) => (
												<Seat key={s.id} s={s} active={sel?.id === s.id} onPick={setPicked} />
											))}
										</div>
									))}
								</div>
							</div>
							<ul className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-muted md:justify-start">
								{['paid', 'part', 'hold', 'free'].map((k) => (
									<li key={k} className="inline-flex items-center gap-1.5">
										<span className={`size-3 rounded-[3px] border ${SEAT_STYLE[k]}`}></span>
										{t(`dash.seat.${k}`)}
									</li>
								))}
							</ul>
						</div>
						<div className="min-w-0 rounded-[10px] border border-line bg-surface p-4" aria-live="polite">
							{!sel ? (
								<div className="grid h-full min-h-40 place-items-center text-center text-sm text-muted">{t('dash.seatMap.hint')}</div>
							) : (
								<div key={sel.id} className="sd-fade">
									<div className="flex items-start justify-between gap-3">
										<div>
											<p className="font-display text-[2.2rem] leading-none font-semibold text-primary tabular-nums">{sel.id}</p>
											<p className="mt-1 text-xs text-muted">{dep.id}</p>
										</div>
										<Badge tone={{ paid: 'success', part: 'warning', hold: 'neutral', free: 'neutral' }[sel.status]}>{t(`dash.seat.${sel.status}`)}</Badge>
									</div>
									{sel.status === 'free' ? (
										<Button size="sm" variant="outline" className="mt-4" onClick={() => toast.success(t('dash.seatMap.held', { id: sel.id }))}>
											{t('dash.seatMap.hold')}
										</Button>
									) : (
										<dl className="perf mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 pt-3 text-sm">
											<dt className="text-muted">{t('dash.seatMap.name')}</dt>
											<dd className="text-right font-semibold text-fg">{sel.name}</dd>
											<dt className="text-muted">{t('dash.seatMap.room')}</dt>
											<dd className="text-right tabular-nums">{sel.room}</dd>
											<dt className="text-muted">{t('dash.seatMap.paid')}</dt>
											<dd className="text-right tabular-nums">{formatPercent(sel.pct, intl)}</dd>
											<dt className="text-muted">{t('dash.seatMap.docs')}</dt>
											<dd className="text-right tabular-nums">{`${sel.docs}/5`}</dd>
											{sel.jid && (
												<>
													<dt className="text-muted">{t('jam.col.id')}</dt>
													<dd className="text-right tabular-nums">{sel.jid}</dd>
												</>
											)}
										</dl>
									)}
								</div>
							)}
						</div>
					</div>
				</Card>

				<Card title={t('dash.weekly.title')} actions={<span className="text-xs text-muted">{t('dash.weekly.unit')}</span>}>
					<AreaCompare data={WEEKS.map((w) => ({ label: `${t('dash.weekly.w')}${w.week}`, cur: w.cur, prev: w.prev }))} names={{ cur: '2026', prev: '2025' }} ariaLabel={t('dash.weekly.title')} />
				</Card>
</div>

				<div className="grid grid-cols-1 content-start gap-4 xl:col-span-4">
					<Card title={t('dash.kpi.title')}>
						<ul className="divide-y divide-line">
							<Kpi label={t('dash.kpi.seats')} value={`${SEATS_FILLED}/${SEATS_QUOTA}`} delta={0.062} data={spark(3, 14, 14, 3)} />
							<Kpi label={t('dash.kpi.paid')} value={formatRupiahShort(PAID_SUM, intl)} delta={0.118} data={spark(5, 14, 12, 4)} color={3} />
							<Kpi label={t('dash.kpi.due')} value={formatRupiahShort(DUE_SUM, intl)} delta={-0.034} data={spark(8, 14, 16, 3)} good={false} color={2} />
							<Kpi label={t('dash.kpi.docs')} value={String(DOC_OPEN)} delta={-0.09} data={spark(12, 14, 12, 3)} good={false} color={2} />
						</ul>
					</Card>
					<Card title={t('dash.target.title')}>
						<Gauge value={112} max={150} label={t('dash.target.unit')} sub={t('dash.target.sub', { n: 38 })} ariaLabel={t('dash.target.title')} />
					</Card>
<Card title={t('dash.queue.title')}>
					<ul className="grid grid-cols-1">
						{queue.map(([k, n, href]) => (
							<li key={k} className="border-b border-line last:border-b-0">
								<AppLink href={link(href)} className="flex min-h-12 items-center justify-between gap-3 text-sm text-fg hover:text-primary">
									<span>{t(k)}</span>
									<span className="font-display text-xl font-semibold text-accent tabular-nums">{n}</span>
								</AppLink>
							</li>
						))}
					</ul>
				</Card>
				</div>

				<Card className="xl:col-span-4" title={t('dash.status.title')}>
					<Donut
						data={[
							{ label: t('dash.seat.paid'), value: TOTALS.paid, color: 1 },
							{ label: t('dash.seat.part'), value: TOTALS.part, color: 2 },
							{ label: t('dash.seat.hold'), value: TOTALS.hold, color: 4 },
							{ label: t('dash.seat.free'), value: TOTALS.free, color: 5 }
						]}
						centerValue={formatNumber(TOTALS.paid + TOTALS.part + TOTALS.hold + TOTALS.free, intl)}
						centerLabel={t('dash.status.unit')}
						ariaLabel={t('dash.status.title')}
					/>
				</Card>
				<Card className="xl:col-span-4" title={t('dash.revenue.title')} actions={<span className="text-xs text-muted">{formatRupiah(PAID_SUM)}</span>}>
					<HBars rows={BY_PKG.map((b, i) => ({ label: t(`landing.schedule.pkg.${b.code}`), value: b.value, color: i === 0 ? 1 : i === 1 ? 2 : 4 }))} format={(v) => formatRupiahShort(v, intl)} ariaLabel={t('dash.revenue.title')} />
				</Card>
				<Card className="xl:col-span-4" title={t('dash.funnel.title')}>
					<Funnel
						steps={[
							{ label: t('dash.funnel.lead'), value: 320 },
							{ label: t('dash.funnel.talk'), value: 188 },
							{ label: t('dash.funnel.dp'), value: 96 },
							{ label: t('dash.funnel.paid'), value: 61 },
							{ label: t('dash.funnel.go'), value: 44 }
						]}
						ariaLabel={t('dash.funnel.title')}
					/>
				</Card>

			</div>
		</>
	);
}
