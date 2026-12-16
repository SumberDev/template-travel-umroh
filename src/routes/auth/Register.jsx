import { useState } from 'react';
import { Mail, Lock, User } from 'lucide-react';
import Button from '../../lib/components/Button.jsx';
import Input from '../../lib/components/Input.jsx';
import Select from '../../lib/components/Select.jsx';
import Checkbox from '../../lib/components/Checkbox.jsx';
import AppLink from '../../lib/components/AppLink.jsx';
import { toast } from '../../lib/stores/toast.js';
import { t } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';
import { useGoto } from '../../lib/utils/navigation.js';

export default function Register() {
	const goto = useGoto();
	const [v, setV] = useState({ name: '', email: '', branch: 'timur', password: '', agree: false });
	const [loading, setLoading] = useState(false);
	const [errors, setErrors] = useState(/** @type {Record<string, string>} */ ({}));
	const set = (/** @type {string} */ k) => (/** @type {any} */ e) => setV((s) => ({ ...s, [k]: e.target.value }));

	async function submit(/** @type {import('react').FormEvent} */ e) {
		e.preventDefault();
		const next = /** @type {Record<string, string>} */ ({});
		if (v.name.trim().length < 3) next.name = t('validation.required');
		if (!/^\S+@\S+\.\S+$/.test(v.email)) next.email = t('validation.email');
		if (v.password.length < 8) next.password = t('validation.minPassword', { min: 8 });
		if (!v.agree) next.agree = t('validation.agree');
		setErrors(next);
		if (Object.keys(next).length) return;
		setLoading(true);
		await new Promise((r) => setTimeout(r, 700));
		setLoading(false);
		toast.success(t('auth.register.success'));
		goto(link('/dashboard'));
	}

	return (
		<>
			<title>{`${t('auth.register.title')} · ${t('brand.name')}`}</title>
			<h1 className="font-display text-[2rem] leading-none font-semibold text-fg">{t('auth.register.title')}</h1>
			<form className="mt-6 grid grid-cols-1 gap-4" onSubmit={submit} noValidate>
				<Input label={t('form.fullName')} icon={User} value={v.name} onChange={set('name')} autoComplete="name" required error={errors.name} />
				<Input label={t('form.email')} type="email" icon={Mail} value={v.email} onChange={set('email')} autoComplete="email" required error={errors.email} />
				<Select
					label={t('auth.register.branch')}
					value={v.branch}
					onChange={set('branch')}
					options={[
						{ value: 'timur', label: t('shell.branches.timur') },
						{ value: 'bekasi', label: t('shell.branches.bekasi') },
						{ value: 'depok', label: t('shell.branches.depok') }
					]}
				/>
				<Input label={t('form.password')} type="password" icon={Lock} value={v.password} onChange={set('password')} autoComplete="new-password" hint={t('auth.register.passwordHint')} required error={errors.password} />
				<div>
					<Checkbox checked={v.agree} onChange={(e) => setV((s) => ({ ...s, agree: e.target.checked }))} label={t('auth.register.agree')} className="min-h-11 items-center" />
					{errors.agree && <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.agree}</p>}
				</div>
				<Button type="submit" size="lg" block loading={loading}>
					{t('auth.register.submit')}
				</Button>
			</form>
			<p className="mt-6 text-center text-sm text-muted">
				{t('auth.register.haveAccount')}{' '}
				<AppLink href={link('/login')} className="inline-flex min-h-11 items-center font-semibold text-primary hover:underline">
					{t('auth.register.login')}
				</AppLink>
			</p>
		</>
	);
}
