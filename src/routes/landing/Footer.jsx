import Logo from '../../lib/layout/Logo.jsx';
import AppLink from '../../lib/components/AppLink.jsx';
import { Wrap } from './Section.jsx';
import { t, tm } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';

export default function Footer() {
	const social = /** @type {string[]} */ (tm('landing.footer.socialItems'));
	return (
		<footer className="border-t border-line bg-surface/60 py-12">
			<Wrap>
				<div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
					<div>
						<Logo />
						<p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">{t('landing.footer.blurb')}</p>
					</div>
					<div className="text-sm">
						<p className="text-xs font-semibold tracking-[0.12em] text-muted uppercase">{t('landing.footer.visit')}</p>
						<p className="mt-3 text-fg">{t('landing.office.address')}</p>
						<p className="mt-1 text-muted">{tm('landing.office.hours')[0]}</p>
					</div>
					<div className="text-sm">
						<p className="text-xs font-semibold tracking-[0.12em] text-muted uppercase">{t('landing.footer.contact')}</p>
						<p className="mt-3 text-fg">{t('landing.office.phone')}</p>
						<p className="mt-1 text-muted">{t('landing.office.email')}</p>
					</div>
					<div className="text-sm">
						<p className="text-xs font-semibold tracking-[0.12em] text-muted uppercase">{t('landing.footer.social')}</p>
						<ul className="mt-3 grid gap-1 text-fg">
							{social.map((s) => (
								<li key={s}>{s}</li>
							))}
						</ul>
					</div>
				</div>
				<div className="perf mt-10 flex flex-col gap-3 pt-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
					<p>{`${t('brand.name')}. ${t('landing.footer.rights')}`}</p>
					<p className="flex flex-wrap items-center gap-x-5 gap-y-1">
						<AppLink href={link('/login')} className="inline-flex min-h-10 items-center underline underline-offset-4 hover:text-fg">
							{t('landing.footer.staff')}
						</AppLink>
						<a href="https://sumberdev.com" className="inline-flex min-h-10 items-center underline underline-offset-4 hover:text-fg">
							{t('landing.footer.credit')}
						</a>
					</p>
				</div>
			</Wrap>
		</footer>
	);
}
