import Manager, { MiniCard } from '../../lib/components/Manager.jsx';
import Badge from '../../lib/components/Badge.jsx';
import { Donut, HBars, MiniColumns } from '../../lib/charts/charts.jsx';
import { JAMAAH, REF_DATE } from '../../lib/data/dummy.js';
import { STATUS_TONE } from '../../lib/config/status.js';
import { formatDate, formatRupiah, formatRupiahShort } from '../../lib/utils/format.js';
import { i18n, t } from '../../lib/i18n/index.js';

const ROWS = JAMAAH.map((j) => ({ ...j, rest: j.total - j.paid, pct: Math.round((j.paid / j.total) * 100) }));
const STAGES = ['dp', 'installment', 'paid', 'late'];
const stageOf = (/** @type {number} */ paid, /** @type {number} */ total, /** @type {string} */ was) => (paid >= total ? 'paid' : was === 'late' ? 'late' : paid / total < 0.35 ? 'dp' : 'installment');

export default function Pembayaran() {
	const intl = i18n.intl;
	const sum = (/** @type {string} */ k) => ROWS.reduce((s, r) => s + r[k], 0);
	const stageCount = (/** @type {string} */ s) => ROWS.filter((r) => r.stage === s).length;
	const weeks = [0, 1, 2, 3].map((w) => ({
		label: `${t('pay.strip.w')}${w + 1}`,
		value: Math.round(ROWS.filter((r) => r.stage !== 'paid').filter((r) => { const d = (new Date(r.nextDue).getTime() - REF_DATE.getTime()) / 86400000; return d >= w * 7 && d < (w + 1) * 7; }).reduce((s, r) => s + Math.min(r.rest, r.total / r.installments), 0) / 1000000)
	}));
	return (
		<Manager
			title={t('pay.title')}
			addLabel={t('pay.add')}
			rows={ROWS}
			itemName={(r) => `${r.name} (${r.id})`}
			searchKeys={['id', 'name', 'departure']}
			filter={{ key: 'stage', label: t('pay.col.stage'), options: STAGES.map((s) => ({ value: s, label: t(`status.${s}`) })) }}
			columns={[
				{ key: 'name', label: t('pay.col.name'), sortable: true },
				{ key: 'paid', label: t('pay.col.paid'), sortable: true, align: 'right' },
				{ key: 'rest', label: t('pay.col.rest'), sortable: true, align: 'right' },
				{ key: 'pct', label: t('pay.col.progress'), sortable: true, hideBelow: 'md' },
				{ key: 'nextDue', label: t('pay.col.due'), sortable: true, hideBelow: 'lg' },
				{ key: 'stage', label: t('pay.col.stage') }
			]}
			cell={(r, c) => {
				switch (c.key) {
					case 'name':
						return (
							<span className="block">
								<span className="font-medium">{r.name}</span>
								<span className="block text-xs text-muted tabular-nums">{`${r.id} · ${r.departure}`}</span>
							</span>
						);
					case 'paid':
						return <span className="font-semibold tabular-nums">{formatRupiah(r.paid)}</span>;
					case 'rest':
						return <span className={`tabular-nums ${r.rest ? 'text-fg' : 'text-muted'}`}>{formatRupiah(r.rest)}</span>;
					case 'pct':
						return (
							<span className="flex items-center gap-2">
								<span className="h-2 w-20 overflow-hidden rounded-sm bg-surface-2">
									<span className="block h-full bg-gold" style={{ width: `${r.pct}%` }}></span>
								</span>
								<span className="w-9 text-xs tabular-nums">{`${r.pct}%`}</span>
							</span>
						);
					case 'nextDue':
						return r.stage === 'paid' ? <span className="text-muted">{t('pay.none')}</span> : <span className="tabular-nums">{formatDate(r.nextDue, 'medium', intl)}</span>;
					default:
						return <Badge tone={STATUS_TONE[r.stage]} dot>{t(`status.${r.stage}`)}</Badge>;
				}
			}}
			fields={[
				{ key: 'id', label: t('pay.form.id'), span: true, pattern: /^JM-\d{4}$/, patternMsg: 'pay.form.idError' },
				{ key: 'amount', label: t('pay.form.amount'), type: 'number', min: 50000 },
				{ key: 'method', label: t('pay.form.method'), type: 'select', options: ['transfer', 'cash', 'qris'].map((m) => ({ value: m, label: t(`pay.method.${m}`) })) }
			]}
			blank={() => ({ id: 'JM-0001', amount: '2500000', method: 'transfer' })}
			validate={(f, rows) => (rows.some((r) => r.id === f.id.trim()) ? {} : { id: t('pay.form.idError') })}
			toRow={(f, _editing, rows) => {
				const r = rows.find((x) => x.id === f.id.trim());
				const paid = Math.min(r.total, r.paid + Number(f.amount));
				return { ...r, paid, rest: r.total - paid, pct: Math.round((paid / r.total) * 100), stage: stageOf(paid, r.total, r.stage === 'late' && paid < r.total * 0.9 ? 'late' : 'x') };
			}}
			strip={
				<>
					<MiniCard title={t('pay.strip.stage')}>
						<Donut size={104} data={STAGES.map((s, i) => ({ label: t(`status.${s}`), value: stageCount(s), color: [4, 1, 3, 2][i] }))} centerValue={String(ROWS.length)} centerLabel={t('pay.strip.unit')} ariaLabel={t('pay.strip.stage')} />
					</MiniCard>
					<MiniCard title={t('pay.strip.total')}>
						<HBars format={(v) => formatRupiahShort(v, intl)} ariaLabel={t('pay.strip.total')} rows={[{ label: t('pay.col.paid'), value: sum('paid'), color: 1 }, { label: t('pay.col.rest'), value: sum('rest'), color: 2 }]} />
					</MiniCard>
					<MiniCard title={t('pay.strip.due')} label={t('pay.strip.million')}>
						<MiniColumns data={weeks} color={2} ariaLabel={t('pay.strip.due')} />
					</MiniCard>
				</>
			}
		/>
	);
}
