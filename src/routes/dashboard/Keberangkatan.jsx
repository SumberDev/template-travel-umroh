import { Download } from 'lucide-react';
import Manager, { MiniCard } from '../../lib/components/Manager.jsx';
import Badge from '../../lib/components/Badge.jsx';
import { MiniColumns, SegBar } from '../../lib/charts/charts.jsx';
import { DEPARTURES, MUTHAWIF, NEXT_DEPARTURES, PACKAGES } from '../../lib/data/dummy.js';
import { STATUS_TONE } from '../../lib/config/status.js';
import { formatDate } from '../../lib/utils/format.js';
import { toast } from '../../lib/stores/toast.js';
import { i18n, t } from '../../lib/i18n/index.js';

const STATUSES = ['scheduled', 'manifest', 'departed', 'arrived', 'delayed'];
const pkgName = (/** @type {string} */ c) => t(`landing.schedule.pkg.${c}`);

/** Kartu boarding pass keberangkatan terdekat. */
function Pass({ d }) {
	const intl = i18n.intl;
	return (
		<div className="stub grid grid-cols-[1fr_auto] overflow-hidden rounded-[10px] border border-line bg-surface [--stub-x:68%]">
			<div className="min-w-0 p-3">
				<p className="text-[10px] font-semibold tracking-[0.14em] text-muted uppercase">{t('dep.strip.next')}</p>
				<p className="font-display mt-1 text-[1.7rem] leading-none font-semibold text-fg tabular-nums">{formatDate(d.date, 'medium', intl)}</p>
				<p className="mt-1 truncate text-xs text-muted">{`${pkgName(d.pkg)} · ${d.muthawif}`}</p>
				<p className="mt-2 flex items-center gap-2 text-xs font-semibold text-primary tabular-nums">
					<span>CGK</span>
					<span className="h-px flex-1 bg-gold"></span>
					<span>MED</span>
				</p>
			</div>
			<div className="perf-v grid place-items-center px-4 text-center">
				<div>
					<p className="text-[10px] text-muted">{t('dep.col.seats')}</p>
					<p className="font-display text-2xl leading-none font-semibold text-fg tabular-nums">{`${d.filled}/${d.quota}`}</p>
					<p className="mt-1 text-[10px] text-muted tabular-nums">{d.flight}</p>
				</div>
			</div>
		</div>
	);
}

export default function Keberangkatan() {
	const intl = i18n.intl;
	const byMonth = ['2026-12', '2027-01', '2027-02', '2027-03', '2027-04', '2027-05'].map((m) => ({ label: m.slice(5), value: DEPARTURES.filter((d) => d.date.slice(0, 7) === m).reduce((s, d) => s + d.filled, 0) }));
	const count = (/** @type {string} */ s) => DEPARTURES.filter((d) => d.status === s).length;
	return (
		<Manager
			title={t('dep.title')}
			addLabel={t('dep.add')}
			rows={DEPARTURES.map((d) => ({ ...d, __extra: null }))}
			itemName={(r) => r.id}
			searchKeys={['id', 'pkg', 'muthawif', 'flight']}
			filter={{ key: 'status', label: t('dep.col.status'), options: STATUSES.map((s) => ({ value: s, label: t(`status.${s}`) })) }}
			columns={[
				{ key: 'id', label: t('dep.col.id'), sortable: true },
				{ key: 'date', label: t('dep.col.date'), sortable: true },
				{ key: 'pkg', label: t('dep.col.pkg'), sortable: true, hideBelow: 'sm' },
				{ key: 'muthawif', label: t('dep.col.guide'), hideBelow: 'md' },
				{ key: 'flight', label: t('dep.col.flight'), hideBelow: 'lg' },
				{ key: 'filled', label: t('dep.col.seats'), sortable: true, hideBelow: 'md' },
				{ key: 'status', label: t('dep.col.status') }
			]}
			cell={(r, c) => {
				switch (c.key) {
					case 'id':
						return <span className="font-semibold tabular-nums">{r.id}</span>;
					case 'date':
						return <span className="tabular-nums">{formatDate(r.date, 'medium', intl)}</span>;
					case 'pkg':
						return pkgName(r.pkg);
					case 'muthawif':
						return r.muthawif;
					case 'flight':
						return <span className="text-xs text-muted tabular-nums">{`${r.flight} · ${r.gate}`}</span>;
					case 'filled':
						return (
							<span className="flex items-center gap-2">
								<span className="h-2 w-16 overflow-hidden rounded-sm bg-surface-2">
									<span className="block h-full bg-gold" style={{ width: `${(r.filled / r.quota) * 100}%` }}></span>
								</span>
								<span className="text-xs tabular-nums">{`${r.filled}/${r.quota}`}</span>
							</span>
						);
					default:
						return <Badge tone={STATUS_TONE[r.status]} dot>{t(`status.${r.status}`)}</Badge>;
				}
			}}
			extraActions={
				<button type="button" onClick={() => toast.success(t('dep.manifestDone'))} className="inline-flex h-11 items-center gap-2 rounded-[10px] border border-line bg-surface px-4 text-sm font-semibold text-fg hover:bg-surface-2">
					<Download className="size-4" aria-hidden="true" />
					{t('dep.manifest')}
				</button>
			}
			fields={[
				{ key: 'date', label: t('dep.col.date'), type: 'date' },
				{ key: 'pkg', label: t('dep.col.pkg'), type: 'select', options: PACKAGES.map((p) => ({ value: p.code, label: pkgName(p.code) })) },
				{ key: 'muthawif', label: t('dep.col.guide'), type: 'select', span: true, options: MUTHAWIF.map((m) => ({ value: m, label: m })) },
				{ key: 'quota', label: t('dep.form.quota'), type: 'number' },
				{ key: 'status', label: t('dep.col.status'), type: 'select', options: STATUSES.map((s) => ({ value: s, label: t(`status.${s}`) })) }
			]}
			blank={() => ({ date: '2027-07-09', pkg: 'RG9', muthawif: MUTHAWIF[0], quota: '42', status: 'scheduled' })}
			toRow={(f, editing, rows) => {
				const p = PACKAGES.find((x) => x.code === f.pkg) ?? PACKAGES[0];
				const d = String(f.date);
				return { id: editing?.id ?? `RH-${d.slice(2, 4)}${d.slice(5, 7)}${String.fromCharCode(65 + (rows.length % 26))}`, date: new Date(`${d}T09:00:00+07:00`).toISOString(), pkg: p.code, days: p.days, muthawif: f.muthawif, quota: Number(f.quota), filled: Math.min(editing?.filled ?? 0, Number(f.quota)), status: f.status, flight: editing?.flight ?? 'SA 720', gate: editing?.gate ?? 'CGK T3' };
			}}
			strip={
				<>
					<Pass d={NEXT_DEPARTURES[0]} />
					<MiniCard title={t('dep.strip.status')}>
						<SegBar segments={[{ label: t('status.scheduled'), value: count('scheduled'), color: 4 }, { label: t('status.manifest'), value: count('manifest'), color: 1 }, { label: t('status.delayed'), value: count('delayed'), color: 2 }, { label: t('status.arrived'), value: count('arrived') + count('departed'), color: 3 }]} ariaLabel={t('dep.strip.status')} />
					</MiniCard>
					<MiniCard title={t('dep.strip.month')} label={t('dep.strip.unit')}>
						<MiniColumns data={byMonth} ariaLabel={t('dep.strip.month')} />
					</MiniCard>
				</>
			}
		/>
	);
}
