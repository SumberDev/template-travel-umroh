/** Topbar panel admin: tanggal dan shift hari ini, aksi cepat. data-testid="sidebar-toggle" WAJIB dipertahankan (dipakai QA). */
import { Menu, PanelLeftClose, PanelLeftOpen, Plus } from 'lucide-react';
import ThemeToggle from './ThemeToggle.jsx';
import LangToggle from './LangToggle.jsx';
import Button from '../components/Button.jsx';
import { ui, useUi } from '../stores/ui.js';
import { i18n, t } from '../i18n/index.js';
import { link } from '../utils/paths.js';
import { formatDate } from '../utils/format.js';
import { REF_DATE } from '../data/dummy.js';

export default function Navbar() {
	const { desktop, collapsed, mobileOpen } = useUi();
	return (
		<header className="glass sticky top-0 z-20 flex h-16 shrink-0 items-center gap-1 border-b border-line px-3 sm:gap-2 sm:px-5 lg:px-6">
			<button
				type="button"
				data-testid="sidebar-toggle"
				className="grid size-11 shrink-0 place-items-center rounded-[10px] text-muted transition hover:bg-surface-2 hover:text-fg"
				aria-controls="app-sidebar"
				aria-expanded={desktop ? !collapsed : mobileOpen}
				aria-label={t('a11y.toggleSidebar')}
				onClick={() => ui.toggleSidebar()}
			>
				<Menu className="size-5 lg:hidden" aria-hidden="true" />
				<PanelLeftClose className="hidden size-5 lg:block lg:sidebar-collapsed:hidden" aria-hidden="true" />
				<PanelLeftOpen className="hidden size-5 lg:sidebar-collapsed:block" aria-hidden="true" />
			</button>

			<div className="mr-auto min-w-0 leading-tight">
				<p className="truncate text-sm font-semibold text-fg">
					<span className="sm:hidden">{formatDate(REF_DATE, 'medium', i18n.intl)}</span>
					<span className="hidden sm:inline">{formatDate(REF_DATE, 'full', i18n.intl)}</span>
				</p>
				<p className="truncate text-xs text-muted">{t('shell.shift')}</p>
			</div>

			<Button href={link('/dashboard/jamaah?baru=1')} size="sm" variant="outline" className="hidden gap-1 md:inline-flex">
				<Plus className="size-4" aria-hidden="true" />
				{t('shell.quickJamaah')}
			</Button>
			<Button href={link('/dashboard/pembayaran?baru=1')} size="sm" className="hidden gap-1 sm:inline-flex">
				<Plus className="size-4" aria-hidden="true" />
				{t('shell.quickPayment')}
			</Button>
			<LangToggle />
			<ThemeToggle />
		</header>
	);
}
