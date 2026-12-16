import Manager, { MiniCard } from '../../lib/components/Manager.jsx';
import { HBars, MiniColumns, SegBar } from '../../lib/charts/charts.jsx';
import { DEPARTURES, JAMAAH, docScore } from '../../lib/data/dummy.js';
import { t } from '../../lib/i18n/index.js';

const DOCS = ['passport', 'visa', 'mening', 'book', 'photo'];
const DOT = { ok: 'bg-emerald-600 dark:bg-emerald-400', wip: 'bg-amber-500', missing: 'bg-red-600 dark:bg-red-400' };
const UP = DEPARTURES.filter((d) => d.status !== 'arrived');

export function DocDots({ j }) {
	return (
		<span className="inline-flex items-center gap-1.5">
			<span className="inline-flex gap-1" role="img" aria-label={`${docScore(j)}/5`}>
				{DOCS.map((k) => (
					<span key={k} title={`${t(`doc.kinds.${k}`)}: ${t(`status.${j[k]}`)}`} className={`size-2.5 rounded-full ${DOT[j[k]]}`}></span>
				))}
			</span>
			<span className="text-xs text-muted tabular-nums">{`${docScore(j)}/5`}</span>
		</span>
	);
}

export default function Jamaah() {
	const cities = Object.entries(JAMAAH.reduce((m, j) => ({ ...m, [j.city]: (m[j.city] ?? 0) + 1 }), /** @type {Record<string, number>} */ ({}))).sort((a, b) => b[1] - a[1]);
	const ages = [30, 40, 50, 60, 70].map((a) => ({ label: `${a}+`, value: JAMAAH.filter((j) => j.age >= a && j.age < a + 10).length }));
	const room = (/** @type {string} */ k) => JAMAAH.filter((j) => j.roomType === k).length;
	return (
		<Manager
			title={t('jam.title')}
			addLabel={t('jam.add')}
			rows={JAMAAH}
			itemName={(r) => r.name}
			searchKeys={['id', 'name', 'passportNo', 'city', 'departure']}
			filter={{ key: 'pkg', label: t('jam.col.pkg'), options: ['RG9', 'RG12', 'TR12', 'RM14', 'KL9'].map((p) => ({ value: p, label: t(`landing.schedule.pkg.${p}`) })) }}
			columns={[
				{ key: 'id', label: t('jam.col.id'), sortable: true },
				{ key: 'name', label: t('jam.col.name'), sortable: true },
				{ key: 'passportNo', label: t('jam.col.passport'), hideBelow: 'md' },
				{ key: 'mahram', label: t('jam.col.mahram'), hideBelow: 'lg' },
				{ key: 'departure', label: t('jam.col.dep'), sortable: true, hideBelow: 'sm' },
				{ key: 'room', label: t('jam.col.room'), hideBelow: 'md' },
				{ key: 'docs', label: t('jam.col.docs') }
			]}
			cell={(r, c) => {
				switch (c.key) {
					case 'id':
						return <span className="font-semibold tabular-nums">{r.id}</span>;
					case 'name':
						return (
							<span className="block">
								<span className="font-medium">{r.name}</span>
								<span className="block text-xs text-muted">{`${t(`jam.gender.${r.gender}`)}, ${r.age} ${t('jam.yrs')}, ${r.city}`}</span>
							</span>
						);
					case 'passportNo':
						return <span className="tabular-nums">{r.passportNo}</span>;
					case 'mahram':
						return r.mahram || <span className="text-muted">{t('jam.solo')}</span>;
					case 'departure':
						return <span className="tabular-nums">{r.departure}</span>;
					case 'room':
						return (
							<span className="tabular-nums">
								{r.room} <span className="text-xs text-muted">{t(`jam.room.${r.roomType}`)}</span>
							</span>
						);
					default:
						return <DocDots j={r} />;
				}
			}}
			fields={[
				{ key: 'name', label: t('jam.col.name'), span: true },
				{ key: 'gender', label: t('jam.form.gender'), type: 'select', options: [{ value: 'F', label: t('jam.gender.F') }, { value: 'M', label: t('jam.gender.M') }] },
				{ key: 'age', label: t('jam.form.age'), type: 'number', min: 1 },
				{ key: 'city', label: t('jam.form.city') },
				{ key: 'phone', label: t('form.phone'), type: 'tel' },
				{ key: 'passportNo', label: t('jam.col.passport'), pattern: /^[A-Z]\d{7}$/, patternMsg: 'validation.passport' },
				{ key: 'departure', label: t('jam.col.dep'), type: 'select', options: UP.map((d) => ({ value: d.id, label: `${d.id} · ${t(`landing.schedule.pkg.${d.pkg}`)}` })) },
				{ key: 'roomType', label: t('jam.form.roomType'), type: 'select', options: ['quad', 'triple', 'double'].map((k) => ({ value: k, label: t(`jam.room.${k}`) })) },
				{ key: 'mahram', label: t('jam.col.mahram'), span: true, required: false }
			]}
			blank={() => ({ name: '', gender: 'F', age: '52', city: 'Jakarta Timur', phone: '', passportNo: '', departure: UP[2].id, roomType: 'quad', mahram: '' })}
			toRow={(f, editing, rows) => {
				const dep = UP.find((d) => d.id === f.departure) ?? UP[0];
				const base = editing ?? { id: `JM-${String(rows.length + 1).padStart(4, '0')}`, room: 'M-201', passport: 'wip', visa: 'missing', mening: 'missing', book: 'missing', photo: 'missing', total: 32900000, paid: 5000000, stage: 'dp', nextDue: dep.date, installments: 4 };
				return { ...base, name: f.name.trim(), gender: f.gender, age: Number(f.age), city: f.city.trim(), phone: f.phone.trim(), passportNo: f.passportNo.trim(), departure: dep.id, depDate: dep.date, pkg: dep.pkg, roomType: f.roomType, mahram: f.mahram.trim() };
			}}
			strip={
				<>
					<MiniCard title={t('jam.strip.age')}>
						<MiniColumns data={ages} color={1} ariaLabel={t('jam.strip.age')} />
					</MiniCard>
					<MiniCard title={t('jam.strip.city')}>
						<HBars rows={cities.slice(0, 4).map(([label, value], i) => ({ label, value, color: i === 0 ? 1 : 4 }))} ariaLabel={t('jam.strip.city')} />
					</MiniCard>
					<MiniCard title={t('jam.strip.room')}>
						<SegBar segments={['quad', 'triple', 'double'].map((k, i) => ({ label: t(`jam.room.${k}`), value: room(k), color: [1, 2, 4][i] }))} ariaLabel={t('jam.strip.room')} />
					</MiniCard>
				</>
			}
		/>
	);
}
