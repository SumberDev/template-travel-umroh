/** Logo Rihlah: jendela lengkung berbintang delapan, nama dari i18n `brand.name`. */
import AppLink from '../components/AppLink.jsx';
import { t } from '../i18n/index.js';
import { link } from '../utils/paths.js';

export function Mark({ className = 'size-9' }) {
	return (
		<svg viewBox="0 0 36 36" className={`shrink-0 ${className}`} aria-hidden="true">
			<path d="M5 33V16C5 8.8 10.8 3 18 3s13 5.8 13 13v17z" fill="var(--gold)" />
			<path d="M18 11.5l2.1 4.4 4.4 2.1-4.4 2.1L18 24.5l-2.1-4.4L11.5 18l4.4-2.1z" fill="var(--ink-panel)" />
			<path d="M5 33h26" stroke="var(--ink-panel)" strokeWidth="1.5" opacity="0.55" />
		</svg>
	);
}

/** @param {{ href?: string, compact?: boolean, className?: string, labelClass?: string }} props */
export default function Logo({ href = link('/'), compact = false, className = '', labelClass = '' }) {
	return (
		<AppLink href={href} aria-label={t('a11y.home')} className={`flex min-w-0 items-center gap-2.5 text-fg ${className}`}>
			<Mark />
			<span className={`font-display truncate text-[1.45rem] leading-none font-semibold tracking-tight ${compact ? 'sr-only' : ''} ${labelClass}`}>{t('brand.name')}</span>
		</AppLink>
	);
}
