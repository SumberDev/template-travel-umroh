import Manager, { MiniCard } from '../../lib/components/Manager.jsx';
import Badge from '../../lib/components/Badge.jsx';
import { HBars, MiniColumns, SegBar } from '../../lib/charts/charts.jsx';
import { PACKAGES, makePackageRows } from '../../lib/data/dummy.js';
import { STATUS_TONE } from '../../lib/config/status.js';
import { formatDate, formatRupiah } from '../../lib/utils/format.js';
import { i18n, t } from '../../lib/i18n/index.js';

const ROWS = makePackageRows();
const pkgName = (/** @type {string} */ c) => t(`landing.schedule.pkg.${c}`);

export default function Paket() {
	const intl = i18n.intl;
	const count = (/** @type {string} */ s) => ROWS.filter((r) => r.status === s).length;
	return (
		<Manager
			title={t('pkg.title')}
			addLabel={t('pkg.add')}
			rows={ROWS}
			itemName={(r) => `${pkgName(r.pkg)} ${r.id}`}
			searchKeys={['id', 'pkg', 'makkah', 'madinah', 'airline']}
			filter={{ key: 'status', label: t('pkg.col.status'), options: ['open', 'few', 'full', 'closed'].map((s) => ({ value: s, label: t(`status.${s}`) })) }}
			columns={[
				{ key: 'id', label: t('pkg.col.id'), sortable: true },
				{ key: 'pkg', label: t('pkg.col.name'), sortable: true },
				{ key: 'start', label: t('pkg.col.start'), sortable: true, hideBelow: 'sm' },
				{ key: 'hotel', label: t('pkg.col.hotel'), hideBelow: 'lg' },
				{ key: 'airline', label: t('pkg.col.airline'), hideBelow: 'lg' },
				{ key: 'price', label: t('pkg.col.price'), sortable: true, align: 'right' },
				{ key: 'filled', label: t('pkg.col.seats'), sortable: true, hideBelow: 'md' },
				{ key: 'status', label: t('pkg.col.status') }
			]}
			cell={(r, c) => {
				switch (c.key) {
					case 'id':
						return <span className="font-semibold tabular-nums">{r.id}</span>;
					case 'pkg':
						return (
							<span className="block">
								<span className="font-display text-lg leading-tight font-semibold">{pkgName(r.pkg)}</span>
								<span className="block text-xs text-muted">{t('pkg.days', { n: r.days })}</span>
							</span>
						);
					case 'start':
						return <span className="tabular-nums">{formatDate(r.start, 'medium', intl)}</span>;
					case 'hotel':
						return <span className="text-xs text-muted">{`${r.makkah} / ${r.madinah}`}</span>;
					case 'airline':
						return <span className="text-xs text-muted">{r.airline}</span>;
					case 'price':
						return <span className="font-semibold tabular-nums">{formatRupiah(r.price)}</span>;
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
			fields={[
				{ key: 'pkg', label: t('pkg.col.name'), type: 'select', span: true, options: PACKAGES.map((p) => ({ value: p.code, label: pkgName(p.code) })) },
				{ key: 'start', label: t('pkg.col.start'), type: 'date' },
				{ key: 'price', label: t('pkg.col.price'), type: 'number', min: 1000000 },
				{ key: 'quota', label: t('pkg.form.quota'), type: 'number', min: 1 },
				{ key: 'status', label: t('pkg.col.status'), type: 'select', options: ['open', 'few', 'full', 'closed'].map((s) => ({ value: s, label: t(`status.${s}`) })) }
			]}
			blank={() => ({ pkg: 'RG9', start: '2027-07-09', price: '32900000', quota: '40', status: 'open' })}
			toRow={(f, editing, rows) => {
				const p = PACKAGES.find((x) => x.code === f.pkg) ?? PACKAGES[0];
				const d = String(f.start);
				return {
					id: editing?.id ?? `PK-${d.slice(2, 4)}${d.slice(5, 7)}-${String(rows.length + 31)}`,
					pkg: p.code,
					start: new Date(`${d}T09:00:00+07:00`).toISOString(),
					days: p.days,
					makkah: p.makkah,
					madinah: p.madinah,
					airline: p.airline,
					price: Number(f.price),
					quota: Number(f.quota),
					filled: Math.min(editing?.filled ?? 0, Number(f.quota)),
					status: f.status
				};
			}}
			strip={
				<>
					<MiniCard title={t('pkg.strip.status')}>
						<SegBar segments={[{ label: t('status.open'), value: count('open'), color: 3 }, { label: t('status.few'), value: count('few'), color: 1 }, { label: t('status.full'), value: count('full'), color: 2 }]} ariaLabel={t('pkg.strip.status')} />
					</MiniCard>
					<MiniCard title={t('pkg.strip.fill')} label="%">
						<HBars
							ariaLabel={t('pkg.strip.fill')}
							format={(v) => `${v}%`}
							rows={PACKAGES.map((p, i) => {
								const rs = ROWS.filter((r) => r.pkg === p.code);
								const q = rs.reduce((s, r) => s + r.quota, 0) || 1;
								return { label: pkgName(p.code), value: Math.round((rs.reduce((s, r) => s + r.filled, 0) / q) * 100), color: i % 2 ? 2 : 1 };
							}).slice(0, 4)}
						/>
					</MiniCard>
					<MiniCard title={t('pkg.strip.price')} label={t('pkg.strip.unit')}>
						<MiniColumns ariaLabel={t('pkg.strip.price')} data={PACKAGES.map((p) => ({ label: p.code, value: Math.round(p.price / 100000) / 10 }))} format={(v) => String(v).replace('.', ',')} color={4} />
					</MiniCard>
				</>
			}
		/>
	);
}
