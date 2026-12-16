import { useState } from 'react';
import Button from '../../lib/components/Button.jsx';
import Input from '../../lib/components/Input.jsx';
import Select from '../../lib/components/Select.jsx';
import { toast } from '../../lib/stores/toast.js';
import { t, tm } from '../../lib/i18n/index.js';

const PKGS = ['RG9', 'RG12', 'TR12', 'RM14', 'KL9'];

/** Form reservasi demo (validasi sisi klien, tanpa kirim data). @param {{ onDone?: () => void, idp?: string }} props */
export default function ReservationForm({ onDone, idp = 'rsv' }) {
	const months = /** @type {string[]} */ (tm('landing.office.months'));
	const [v, setV] = useState({ name: '', phone: '', pkg: 'RG9', month: '0', people: '2' });
	const [errors, setErrors] = useState(/** @type {Record<string, string>} */ ({}));
	const [busy, setBusy] = useState(false);
	const set = (/** @type {string} */ k) => (/** @type {any} */ e) => setV((s) => ({ ...s, [k]: e.target.value }));

	async function submit(/** @type {import('react').FormEvent} */ e) {
		e.preventDefault();
		const next = /** @type {Record<string, string>} */ ({});
		if (v.name.trim().length < 3) next.name = t('validation.required');
		if (!/^0\d{2,3}[\s-]?\d{3,4}[\s-]?\d{3,5}$/.test(v.phone.trim())) next.phone = t('validation.phone');
		if (!(Number(v.people) >= 1)) next.people = t('validation.positive');
		setErrors(next);
		if (Object.keys(next).length) return;
		setBusy(true);
		await new Promise((r) => setTimeout(r, 600));
		setBusy(false);
		toast.success(t('landing.office.form.success', { name: v.name.trim().split(/\s+/)[0] }));
		setV({ name: '', phone: '', pkg: 'RG9', month: '0', people: '2' });
		onDone?.();
	}

	return (
		<form onSubmit={submit} noValidate className="grid grid-cols-1 gap-4 sm:grid-cols-2">
			<Input id={`${idp}-name`} className="sm:col-span-2" label={t('landing.office.form.name')} value={v.name} onChange={set('name')} autoComplete="name" required error={errors.name} />
			<Input id={`${idp}-phone`} className="sm:col-span-2" label={t('landing.office.form.phone')} hint={t('landing.office.form.phoneHint')} value={v.phone} onChange={set('phone')} type="tel" autoComplete="tel" required error={errors.phone} />
			<Select id={`${idp}-pkg`} label={t('landing.office.form.pkg')} value={v.pkg} onChange={set('pkg')} options={PKGS.map((p) => ({ value: p, label: t(`landing.schedule.pkg.${p}`) }))} />
			<Select id={`${idp}-month`} label={t('landing.office.form.month')} value={v.month} onChange={set('month')} options={months.map((m, i) => ({ value: String(i), label: m }))} />
			<Input id={`${idp}-people`} label={t('landing.office.form.people')} type="number" min="1" max="12" value={v.people} onChange={set('people')} error={errors.people} />
			<div className="flex items-end">
				<Button type="submit" size="lg" block loading={busy}>
					{busy ? t('landing.office.form.sending') : t('landing.office.form.submit')}
				</Button>
			</div>
		</form>
	);
}
