import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from '../../lib/layout/Logo.jsx';
import ThemeToggle from '../../lib/layout/ThemeToggle.jsx';
import LangToggle from '../../lib/layout/LangToggle.jsx';
import Button from '../../lib/components/Button.jsx';
import AppLink from '../../lib/components/AppLink.jsx';
import { t } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';

const LINKS = [
	['#janji', 'landing.nav.promise'],
	['#paket', 'landing.nav.price'],
	['#jadwal', 'landing.nav.schedule'],
	['#ulasan', 'landing.nav.reviews'],
	['#tanya', 'landing.nav.faq'],
	['#kantor', 'landing.nav.office']
];

/** Navbar menempel di atas halaman. @param {{ onJoin: () => void }} props */
export default function Nav({ onJoin }) {
	const [open, setOpen] = useState(false);
	useEffect(() => {
		if (!open) return;
		const onKey = (/** @type {KeyboardEvent} */ e) => e.key === 'Escape' && setOpen(false);
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	}, [open]);
	return (
		<header className="glass sticky top-0 z-40 border-b border-line">
			<div className="mx-auto flex h-16 w-full max-w-[1360px] items-center gap-2 px-4 sm:px-8 lg:px-12">
				<Logo className="mr-auto lg:mr-8" />
				<nav aria-label={t('landing.nav.main')} className="hidden items-center gap-1 lg:flex">
					{LINKS.map(([href, key]) => (
						<a key={href} href={href} className="inline-flex h-10 items-center rounded-[8px] px-3 text-sm font-medium text-muted transition hover:bg-surface-2 hover:text-fg">
							{t(key)}
						</a>
					))}
				</nav>
				<div className="ml-auto hidden lg:block"></div>
				<LangToggle />
				<ThemeToggle />
				<AppLink href={link('/login')} className="hidden h-10 items-center rounded-[8px] px-3 text-sm font-medium text-muted underline-offset-4 hover:text-fg hover:underline md:inline-flex">
					{t('landing.nav.staff')}
				</AppLink>
				<Button size="md" className="hidden sm:inline-flex" onClick={onJoin}>
					{t('landing.nav.cta')}
				</Button>
				<button
					type="button"
					className="grid size-11 shrink-0 place-items-center rounded-[10px] text-fg hover:bg-surface-2 lg:hidden"
					aria-expanded={open}
					aria-controls="landing-menu"
					aria-label={open ? t('landing.nav.closeMenu') : t('landing.nav.menu')}
					onClick={() => setOpen((o) => !o)}
				>
					{open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
				</button>
			</div>
			{open && (
				<div id="landing-menu" className="border-t border-line bg-surface lg:hidden">
					<nav aria-label={t('landing.nav.main')} className="mx-auto grid max-w-[1360px] grid-cols-1 px-4 py-2 sm:px-8">
						{LINKS.map(([href, key]) => (
							<a key={href} href={href} onClick={() => setOpen(false)} className="flex h-12 items-center border-b border-line/70 text-base font-medium text-fg last:border-b-0">
								{t(key)}
							</a>
						))}
						<div className="flex items-center justify-between gap-3 py-3">
							<Button
								onClick={() => {
									setOpen(false);
									onJoin();
								}}
							>
								{t('landing.nav.cta')}
							</Button>
							<AppLink href={link('/login')} className="inline-flex h-11 items-center px-2 text-sm font-medium text-muted underline underline-offset-4">
								{t('landing.nav.staff')}
							</AppLink>
						</div>
					</nav>
				</div>
			)}
		</header>
	);
}
