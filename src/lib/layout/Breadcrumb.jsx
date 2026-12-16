/** Breadcrumb otomatis dari URL + NAV_LABELS. */
import { useLocation } from 'react-router';
import { ChevronRight } from 'lucide-react';
import AppLink from '../components/AppLink.jsx';
import { t } from '../i18n/index.js';
import { link, stripBase } from '../utils/paths.js';
import { NAV_LABELS } from '../config/nav.js';

/** @param {{ className?: string }} props */
export default function Breadcrumb({ className = '' }) {
	const { pathname } = useLocation();
	const parts = stripBase(pathname).split('/').filter(Boolean);
	const crumbs = [{ href: link('/'), label: t('brand.short') }];
	let acc = '';
	for (const part of parts) {
		acc += `/${part}`;
		const key = NAV_LABELS[acc];
		crumbs.push({ href: link(acc), label: key ? t(key) : part });
	}
	return (
		<nav aria-label={t('a11y.breadcrumb')} className={`min-w-0 ${className}`}>
			<ol className="flex min-w-0 flex-wrap items-center gap-x-1 text-[13px]">
				{crumbs.map((c, i) => (
					<li key={c.href} className="flex min-w-0 items-center gap-1">
						{i > 0 && <ChevronRight className="size-3.5 shrink-0 text-muted" aria-hidden="true" />}
						{i === crumbs.length - 1 ? (
							<span className="truncate font-semibold text-primary" aria-current="page">
								{c.label}
							</span>
						) : (
							<AppLink href={c.href} className="inline-flex min-h-8 items-center truncate text-muted hover:text-fg">
								{c.label}
							</AppLink>
						)}
					</li>
				))}
			</ol>
		</nav>
	);
}
