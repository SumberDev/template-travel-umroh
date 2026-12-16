/** Kartu di tengah di atas latar bermotif bintang delapan dan rute terbang. Tanpa panel samping. */
import { Outlet } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import StarPattern from '../../lib/components/StarPattern.jsx';
import Logo from '../../lib/layout/Logo.jsx';
import ThemeToggle from '../../lib/layout/ThemeToggle.jsx';
import LangToggle from '../../lib/layout/LangToggle.jsx';
import AppLink from '../../lib/components/AppLink.jsx';
import { t } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';

export default function AuthLayout() {
	return (
		<div className="relative isolate flex min-h-dvh flex-col overflow-hidden bg-page">
			<StarPattern className="text-gold opacity-[0.16]" size={92} />
			<svg className="pointer-events-none absolute inset-0 -z-0 size-full text-gold opacity-50" preserveAspectRatio="none" viewBox="0 0 1000 700" aria-hidden="true">
				<path d="M-40 560C220 260 520 120 1040 200" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 9" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
				<path d="M-40 640C300 520 700 520 1040 380" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 9" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
			</svg>
			<div className="relative flex items-center justify-between gap-2 px-4 py-3 sm:px-8">
				<AppLink href={link('/')} className="inline-flex h-11 items-center gap-2 rounded-[8px] px-2 text-sm font-medium text-muted hover:text-fg">
					<ArrowLeft className="size-4" aria-hidden="true" />
					{t('auth.backToSite')}
				</AppLink>
				<div className="flex items-center">
					<LangToggle />
					<ThemeToggle />
				</div>
			</div>
			<main className="relative grid flex-1 place-items-center px-4 pt-2 pb-12">
				<div className="w-full max-w-[26rem]">
					<div className="mb-6 text-center">
						<Logo className="mx-auto w-fit" />
						<p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-muted">{t('auth.greeting')}</p>
					</div>
					<div className="glass rounded-[14px] border border-line p-6 shadow-[var(--shadow-card)] sm:p-8">
						<Outlet />
					</div>
					<p className="mt-5 text-center text-xs text-muted">{t('auth.demoNote')}</p>
				</div>
			</main>
		</div>
	);
}
