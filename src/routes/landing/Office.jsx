import { Clock, MapPin, Phone } from 'lucide-react';
import ReservationForm from './ReservationForm.jsx';
import { Wrap, Heading } from './Section.jsx';
import { t, tm } from '../../lib/i18n/index.js';

/** Peta sederhana gaya cetak: jalan, blok, penanda kantor. */
function OfficeMap() {
	return (
		<svg viewBox="0 0 400 320" className="h-auto w-full rounded-[10px] border border-line bg-surface-2" role="img" aria-label={t('landing.office.mapLabel')}>
			<g fill="var(--surface)" stroke="var(--line)">
				<rect x="14" y="14" width="150" height="96" rx="6" />
				<rect x="14" y="130" width="150" height="70" rx="6" />
				<rect x="14" y="220" width="150" height="86" rx="6" />
				<rect x="236" y="14" width="150" height="70" rx="6" />
				<rect x="236" y="104" width="150" height="96" rx="6" />
				<rect x="236" y="220" width="150" height="86" rx="6" />
			</g>
			<g stroke="var(--line)" strokeWidth="1">
				<path d="M40 40h40M40 58h90M40 76h60M40 150h110M40 168h70M262 40h60M262 128h90M262 146h50M262 250h80M262 268h100" opacity="0.8" />
			</g>
			<path d="M0 120h400" stroke="var(--c4)" strokeWidth="18" opacity="0.7" />
			<path d="M0 120h400" stroke="var(--surface)" strokeWidth="1.5" strokeDasharray="10 8" />
			<path d="M200 0v320" stroke="var(--c4)" strokeWidth="14" opacity="0.7" />
			<path d="M200 0v320" stroke="var(--surface)" strokeWidth="1.5" strokeDasharray="10 8" />
			<path d="M0 210h400" stroke="var(--c4)" strokeWidth="10" opacity="0.5" />
			<g className="fill-muted text-[10px] font-semibold tracking-wide">
				<text x="22" y="115" fontSize="10">{t('landing.office.mapStreet1')}</text>
				<text x="206" y="300" fontSize="10">{t('landing.office.mapStreet2')}</text>
				<text x="262" y="196" fontSize="10">{t('landing.office.mapMosque')}</text>
				<text x="24" y="236" fontSize="10">{t('landing.office.mapBus')}</text>
			</g>
			<rect x="248" y="122" width="14" height="14" rx="3" fill="var(--c3)" opacity="0.0" />
			<circle cx="40" cy="244" r="6" fill="var(--c5)" />
			<path d="M320 160l9-6 9 6v10h-18z" fill="var(--c5)" opacity="0.8" />
			<g transform="translate(120 70)">
				<path d="M0 0c-14 0-24 10-24 23 0 17 24 38 24 38s24-21 24-38c0-13-10-23-24-23z" fill="var(--gold)" stroke="var(--ink-panel)" strokeWidth="1.5" />
				<path d="M0 12l3.2 6.8 6.8 3.2-6.8 3.2L0 32l-3.2-6.8L-10 22l6.8-3.2z" fill="var(--ink-panel)" />
				<g transform="translate(-52 -28)">
					<rect width="104" height="22" rx="4" fill="var(--ink-panel)" />
					<text x="52" y="15" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-[oklch(0.95_0.01_85)]">{t('landing.office.mapOffice')}</text>
				</g>
			</g>
		</svg>
	);
}

/** Penutup: lokasi, jam buka, peta, dan form titip nomor. */
export default function Office() {
	const hours = /** @type {string[]} */ (tm('landing.office.hours'));
	return (
		<section id="kantor" className="border-t border-line py-20 sm:py-28">
			<Wrap>
				<Heading kicker={t('landing.office.kicker')} title={t('landing.office.title')} />
				<div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_0.8fr_1.1fr] lg:gap-10">
					<OfficeMap />
					<dl className="grid grid-cols-1 content-start gap-7 text-[15px]">
						<div className="flex gap-3">
							<MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
							<div>
								<dt className="text-xs font-semibold tracking-[0.12em] text-muted uppercase">{t('landing.office.addressLabel')}</dt>
								<dd className="mt-1 text-fg">{t('landing.office.address')}</dd>
							</div>
						</div>
						<div className="flex gap-3">
							<Clock className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
							<div>
								<dt className="text-xs font-semibold tracking-[0.12em] text-muted uppercase">{t('landing.office.hoursLabel')}</dt>
								<dd className="mt-1 grid gap-1 text-fg">
									{hours.map((h) => (
										<span key={h}>{h}</span>
									))}
								</dd>
							</div>
						</div>
						<div className="flex gap-3">
							<Phone className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
							<div>
								<dt className="text-xs font-semibold tracking-[0.12em] text-muted uppercase">{t('landing.office.contactLabel')}</dt>
								<dd className="mt-1 grid gap-1 text-fg">
									<span>{t('landing.office.phone')}</span>
									<span>{t('landing.office.email')}</span>
								</dd>
							</div>
						</div>
					</dl>
					<div className="glass rounded-[14px] border border-line p-5 shadow-[var(--shadow-card)] sm:p-7">
						<h3 className="font-display text-[1.9rem] leading-tight font-semibold text-fg">{t('landing.office.form.title')}</h3>
						<p className="mt-1 mb-5 text-sm text-muted">{t('landing.office.form.note')}</p>
						<ReservationForm idp="office" />
					</div>
				</div>
			</Wrap>
		</section>
	);
}
