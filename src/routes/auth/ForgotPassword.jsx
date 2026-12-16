import { useState } from 'react';
import { Mail } from 'lucide-react';
import Button from '../../lib/components/Button.jsx';
import Input from '../../lib/components/Input.jsx';
import AppLink from '../../lib/components/AppLink.jsx';
import { t } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';

export default function ForgotPassword() {
	const [email, setEmail] = useState('');
	const [error, setError] = useState('');
	const [loading, setLoading] = useState(false);
	const [sent, setSent] = useState(false);

	async function submit(/** @type {import('react').FormEvent} */ e) {
		e.preventDefault();
		if (!/^\S+@\S+\.\S+$/.test(email)) return setError(t('validation.email'));
		setError('');
		setLoading(true);
		await new Promise((r) => setTimeout(r, 700));
		setLoading(false);
		setSent(true);
	}

	return (
		<>
			<title>{`${t('auth.forgot.title')} · ${t('brand.name')}`}</title>
			<h1 className="font-display text-[2rem] leading-none font-semibold text-fg">{sent ? t('auth.forgot.sentTitle') : t('auth.forgot.title')}</h1>
			{sent ? (
				<p className="mt-4 text-sm leading-relaxed text-muted">{t('auth.forgot.sentText', { email })}</p>
			) : (
				<form className="mt-6 grid grid-cols-1 gap-4" onSubmit={submit} noValidate>
					<Input label={t('form.email')} type="email" icon={Mail} value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required error={error} />
					<Button type="submit" size="lg" block loading={loading}>
						{t('auth.forgot.submit')}
					</Button>
				</form>
			)}
			<p className="mt-6 text-center text-sm">
				<AppLink href={link('/login')} className="inline-flex min-h-11 items-center font-semibold text-primary hover:underline">
					{t('auth.forgot.back')}
				</AppLink>
			</p>
		</>
	);
}
