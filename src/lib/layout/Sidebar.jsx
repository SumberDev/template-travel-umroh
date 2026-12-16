/**
 * Sidebar panel admin: pemilih cabang, pencarian (Ctrl K), menu teks dengan hitungan. Desktop bisa diciutkan, < 1024px jadi drawer.
 * data-testid="sidebar" + data-state WAJIB dipertahankan (dipakai QA).
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import { Search, X } from 'lucide-react';
import Logo from './Logo.jsx';
import AppLink from '../components/AppLink.jsx';
import { NAV } from '../config/nav.js';
import { JAMAAH } from '../data/dummy.js';
import { ui, useUi } from '../stores/ui.js';
import { t } from '../i18n/index.js';
import { link, stripBase } from '../utils/paths.js';
import { useGoto } from '../utils/navigation.js';

const BRANCHES = ['timur', 'bekasi', 'depok'];

export default function Sidebar() {
	const { pathname } = useLocation();
	const goto = useGoto();
	const { desktop, mobileOpen, sidebarState } = useUi();
	const [branch, setBranch] = useState('timur');
	const [q, setQ] = useState('');
	const input = useRef(/** @type {HTMLInputElement | null} */ (null));
	const current = stripBase(pathname);
	const isActive = (/** @type {string} */ href) => (href === '/dashboard' ? current === href : current === href || current.startsWith(`${href}/`));

	useEffect(() => {
		const onKey = (/** @type {KeyboardEvent} */ e) => {
			if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
				e.preventDefault();
				if (!ui.desktop && !ui.mobileOpen) ui.toggleSidebar();
				if (ui.desktop && ui.collapsed) ui.setCollapsed(false);
				setTimeout(() => input.current?.focus(), 60);
			}
		};
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	}, []);

	const results = useMemo(() => {
		const s = q.trim().toLowerCase();
		if (s.length < 2) return [];
		const pages = NAV.filter((n) => t(n.label).toLowerCase().includes(s)).map((n) => ({ key: n.href, label: t(n.label), hint: t('shell.page'), href: n.href }));
		const people = JAMAAH.filter((j) => j.name.toLowerCase().includes(s) || j.id.toLowerCase().includes(s))
			.slice(0, 5)
			.map((j) => ({ key: j.id, label: j.name, hint: `${j.id} · ${j.departure}`, href: `/dashboard/jamaah?q=${encodeURIComponent(j.name)}` }));
		return [...pages, ...people];
	}, [q]);

	function open(/** @type {string} */ href) {
		setQ('');
		goto(link(href));
	}

	return (
		<>
			{mobileOpen && !desktop && <button type="button" className="fixed inset-0 z-40 bg-black/55 backdrop-blur-[1px] lg:hidden" aria-label={t('a11y.closeMenu')} onClick={() => ui.closeMobile()}></button>}

			<aside
				id="app-sidebar"
				data-testid="sidebar"
				data-state={sidebarState}
				inert={!desktop && !mobileOpen}
				aria-label={t('a11y.sidebar')}
				className={`fixed inset-y-0 left-0 z-50 flex w-72 max-w-[86vw] flex-col border-r border-line bg-surface transition-[translate,width] duration-200 ease-out ${
					mobileOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
				} lg:sticky lg:top-0 lg:z-30 lg:h-dvh lg:w-[17rem] lg:translate-x-0 lg:shadow-none lg:sidebar-collapsed:w-[4.75rem]`}
			>
				<div className="flex h-16 shrink-0 items-center justify-between gap-2 px-4 lg:sidebar-collapsed:justify-center lg:sidebar-collapsed:px-0">
					<Logo href={link('/dashboard')} className="lg:sidebar-collapsed:[&>span:last-child]:sr-only" />
					<button type="button" className="grid size-11 place-items-center rounded-[8px] text-muted hover:bg-surface-2 hover:text-fg lg:hidden" aria-label={t('a11y.closeMenu')} onClick={() => ui.closeMobile()}>
						<X className="size-5" aria-hidden="true" />
					</button>
				</div>

				<div className="shrink-0 px-4 pb-3 lg:sidebar-collapsed:hidden">
					<label htmlFor="branch" className="text-[11px] font-semibold tracking-[0.12em] text-muted uppercase">
						{t('shell.branch')}
					</label>
					<select
						id="branch"
						value={branch}
						onChange={(e) => setBranch(e.target.value)}
						className="mt-1 h-11 w-full rounded-[10px] border border-line bg-surface-2 px-3 font-display text-lg font-semibold text-fg outline-none focus:border-primary"
					>
						{BRANCHES.map((b) => (
							<option key={b} value={b}>
								{t(`shell.branches.${b}`)}
							</option>
						))}
					</select>
					<div className="relative mt-3">
						<Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
						<input
							ref={input}
							value={q}
							onChange={(e) => setQ(e.target.value)}
							onKeyDown={(e) => {
								if (e.key === 'Escape') setQ('');
								if (e.key === 'Enter' && results[0]) open(results[0].href);
							}}
							type="search"
							placeholder={t('shell.search')}
							aria-label={t('shell.search')}
							className="h-11 w-full rounded-[10px] border border-line bg-surface pr-14 pl-9 text-sm text-fg placeholder:text-muted/80 outline-none focus:border-primary"
						/>
						<kbd className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 rounded-[5px] border border-line px-1.5 py-0.5 text-[10px] font-semibold text-muted" data-i18n-ignore>{'Ctrl K'}</kbd>
						{q.trim().length >= 2 && (
							<ul className="absolute inset-x-0 top-12 z-10 max-h-64 overflow-y-auto rounded-[10px] border border-line bg-surface p-1 shadow-xl">
								{results.length === 0 && <li className="px-3 py-3 text-sm text-muted">{t('shell.noResult')}</li>}
								{results.map((r) => (
									<li key={r.key}>
										<button type="button" onClick={() => open(r.href)} className="flex min-h-11 w-full flex-col items-start justify-center rounded-[8px] px-3 text-left hover:bg-surface-2">
											<span className="text-sm font-medium text-fg">{r.label}</span>
											<span className="text-[11px] text-muted">{r.hint}</span>
										</button>
									</li>
								))}
							</ul>
						)}
					</div>
				</div>

				<nav className="min-h-0 flex-1 overflow-y-auto border-t border-line px-3 py-3" aria-label={t('a11y.mainNav')}>
					<ul className="grid grid-cols-1 gap-0.5">
						{NAV.map((item) => {
							const active = isActive(item.href);
							return (
								<li key={item.href}>
									<AppLink
										href={link(item.href)}
										title={t(item.label)}
										aria-current={active ? 'page' : undefined}
										className={`relative flex h-11 items-center gap-3 rounded-[8px] px-3 text-[15px] transition lg:sidebar-collapsed:justify-center lg:sidebar-collapsed:px-0 ${
											active ? 'bg-primary-soft font-semibold text-primary-soft-fg' : 'font-medium text-muted hover:bg-surface-2 hover:text-fg'
										}`}
									>
										{active && <span className="absolute inset-y-2 left-0 w-[3px] rounded-full bg-gold" aria-hidden="true"></span>}
										<span className="min-w-0 flex-1 truncate lg:sidebar-collapsed:hidden">{t(item.label)}</span>
										<span className="hidden text-xs font-semibold tracking-wide lg:sidebar-collapsed:inline">{item.short}</span>
										{item.count != null && (
											<span className={`text-xs font-semibold tabular-nums lg:sidebar-collapsed:hidden ${item.alert ? 'text-accent' : 'text-muted'}`}>{item.count}</span>
										)}
									</AppLink>
								</li>
							);
						})}
					</ul>
				</nav>

				<div className="shrink-0 border-t border-line px-4 py-3 text-sm lg:sidebar-collapsed:hidden">
					<p className="font-semibold text-fg">{t('shell.userName')}</p>
					<p className="text-xs text-muted">{t('shell.userRole')}</p>
					<p className="mt-1 flex gap-4">
						<AppLink href={link('/')} className="inline-flex min-h-10 items-center text-xs font-medium text-muted underline underline-offset-4 hover:text-fg">
							{t('shell.viewSite')}
						</AppLink>
						<AppLink href={link('/login')} className="inline-flex min-h-10 items-center text-xs font-medium text-muted underline underline-offset-4 hover:text-fg">
							{t('shell.logout')}
						</AppLink>
					</p>
				</div>
			</aside>
		</>
	);
}
