import Manager, { MiniCard } from '../../lib/components/Manager.jsx';
import Badge from '../../lib/components/Badge.jsx';
import { HBars, MiniColumns, SegBar } from '../../lib/charts/charts.jsx';
import { JAMAAH, docScore } from '../../lib/data/dummy.js';
import { STATUS_TONE } from '../../lib/config/status.js';
import { Check } from 'lucide-react';
import { t } from '../../lib/i18n/index.js';

const KINDS = ['passport', 'visa', 'mening', 'book', 'photo'];
const STATES = ['ok', 'wip', 'missing'];
const ROWS = JAMAAH.map((j) => ({ ...j, score: docScore(j) }));

export default function Dokumen() {
	const visa = (/** @type {string} */ s) => ROWS.filter((r) => r.visa === s).length;
	return (
		<Manager
			title={t('doc.title')}
			addLabel={t('doc.add')}
			rows={ROWS}
			hideDelete
			itemName={(r) => `${r.name} (${r.id})`}
			searchKeys={['id', 'name', 'departure', 'passportNo']}
			filter={{ key: 'visa', label: t('doc.kinds.visa'), options: STATES.map((s) => ({ value: s, label: t(`status.${s}`) })) }}
			columns={[
				{ key: 'name', label: t('doc.col.name'), sortable: true },
				...KINDS.map((k) => ({ key: k, label: t(`doc.kinds.${k}`), hideBelow: /** @type {any} */ (k === 'photo' || k === 'book' ? 'lg' : undefined) })),
				{ key: 'score', label: t('doc.col.score'), sortable: true }
			]}
			cell={(r, c) => {
				if (c.key === 'name')
					return (
						<span className="block">
							<span className="font-medium">{r.name}</span>
							<span className="block text-xs text-muted tabular-nums">{`${r.id} · ${r.departure}`}</span>
						</span>
					);
				if (c.key === 'score')
					return (
						<span className="flex items-center gap-2">
							<span className="flex h-2 w-14 gap-px overflow-hidden rounded-sm bg-surface-2">
								<span className="block h-full bg-gold" style={{ width: `${(r.score / 5) * 100}%` }}></span>
							</span>
							<span className="text-xs tabular-nums">{`${r.score}/5`}</span>
						</span>
					);
				return r[c.key] === 'ok' ? (
					<span className="inline-flex items-center gap-1 text-xs text-muted" title={t('status.ok')}>
						<Check className="size-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
						<span className="sr-only">{t('status.ok')}</span>
					</span>
				) : (
					<Badge tone={STATUS_TONE[r[c.key]]} dot>{t(`status.${r[c.key]}`)}</Badge>
				);
			}}
			fields={[
				{ key: 'id', label: t('pay.form.id'), span: true, pattern: /^JM-\d{4}$/, patternMsg: 'pay.form.idError' },
				...KINDS.map((k) => ({ key: k, label: t(`doc.kinds.${k}`), type: 'select', options: STATES.map((s) => ({ value: s, label: t(`status.${s}`) })) }))
			]}
			blank={() => ({ id: 'JM-0001', passport: 'ok', visa: 'wip', mening: 'ok', book: 'ok', photo: 'ok' })}
			validate={(f, rows) => (rows.some((r) => r.id === f.id.trim()) ? {} : { id: t('pay.form.idError') })}
			toRow={(f, _e, rows) => {
				const r = rows.find((x) => x.id === f.id.trim());
				const next = { ...r, passport: f.passport, visa: f.visa, mening: f.mening, book: f.book, photo: f.photo };
				return { ...next, score: docScore(next) };
			}}
			strip={
				<>
					<MiniCard title={t('doc.strip.visa')}>
						<SegBar segments={STATES.map((s, i) => ({ label: t(`status.${s}`), value: visa(s), color: [3, 1, 2][i] }))} ariaLabel={t('doc.strip.visa')} />
					</MiniCard>
					<MiniCard title={t('doc.strip.done')}>
						<HBars ariaLabel={t('doc.strip.done')} rows={KINDS.map((k, i) => ({ label: t(`doc.kinds.${k}`), value: ROWS.filter((r) => r[k] === 'ok').length, color: i % 2 ? 4 : 1 })).slice(0, 4)} />
					</MiniCard>
					<MiniCard title={t('doc.strip.score')}>
						<MiniColumns data={[0, 1, 2, 3, 4, 5].map((n) => ({ label: String(n), value: ROWS.filter((r) => r.score === n).length }))} color={4} ariaLabel={t('doc.strip.score')} />
					</MiniCard>
				</>
			}
		/>
	);
}
