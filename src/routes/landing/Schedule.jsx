import Lava from './Lava.jsx';
import Button from '../../lib/components/Button.jsx';
import { Wrap, Heading } from './Section.jsx';
import { NEXT_DEPARTURES } from '../../lib/data/dummy.js';
import { formatDate } from '../../lib/utils/format.js';
import { i18n, t } from '../../lib/i18n/index.js';

/** Jadwal berangkat di atas latar lava metaball; teks selalu di panel solid. @param {{ onJoin: () => void }} props */
export default function Schedule({ onJoin }) {
	const intl = i18n.intl;
	return (
		<section id="jadwal" className="py-20 sm:py-28">
			<Wrap>
				<div className="relative overflow-hidden rounded-[14px] border border-line bg-surface-2">
					<Lava />
					<div className="relative grid grid-cols-1 gap-6 p-4 sm:p-8 lg:grid-cols-[0.9fr_1.6fr] lg:p-12">
						<div className="self-end rounded-[10px] border border-line bg-surface p-6 sm:p-8 lg:self-start">
							<Heading kicker={t('landing.schedule.kicker')} title={t('landing.schedule.title')} titleClass="!text-[clamp(2rem,3.6vw,3rem)]" />
							<p className="mt-5 text-sm leading-relaxed text-muted">{t('landing.schedule.note')}</p>
							<Button size="lg" className="mt-6" onClick={onJoin}>
								{t('landing.schedule.book')}
							</Button>
						</div>
						<ul className="rounded-[10px] border border-line bg-surface">
							{NEXT_DEPARTURES.map((d) => {
								const left = d.quota - d.filled;
								const date = new Date(d.date);
								return (
									<li key={d.id} className="grid grid-cols-[3.6rem_1fr] items-center gap-x-4 gap-y-3 border-b border-line p-4 last:border-b-0 sm:grid-cols-[4.4rem_1fr_13rem] sm:p-5">
										<div className="text-center">
											<p className="font-display text-[2.4rem] leading-none font-semibold text-fg tabular-nums">{date.toLocaleDateString(intl, { day: 'numeric', timeZone: 'Asia/Jakarta' })}</p>
											<p className="mt-1 text-[11px] font-semibold tracking-[0.12em] text-primary uppercase">{date.toLocaleDateString(intl, { month: 'short', timeZone: 'Asia/Jakarta' })}</p>
										</div>
										<div className="min-w-0">
											<p className="font-display text-[1.45rem] leading-tight font-semibold text-fg">{t(`landing.schedule.pkg.${d.pkg}`)}</p>
											<p className="mt-0.5 text-sm text-muted">{`${t('landing.schedule.depart')} ${formatDate(d.date, 'long', intl)}. ${t('landing.schedule.leader')} ${d.muthawif}.`}</p>
										</div>
										<div className="col-span-2 sm:col-span-1">
											<div className="flex h-2.5 gap-px overflow-hidden rounded-[2px] bg-surface-2" role="img" aria-label={t('landing.schedule.left', { n: left })}>
												<span className="block h-full bg-gold" style={{ width: `${(d.filled / d.quota) * 100}%` }}></span>
											</div>
											<p className={`mt-1.5 text-xs font-semibold tabular-nums ${left <= 6 ? 'text-accent' : 'text-muted'}`}>{left > 0 ? t('landing.schedule.left', { n: left }) : t('landing.schedule.full')}</p>
										</div>
									</li>
								);
							})}
						</ul>
					</div>
				</div>
			</Wrap>
		</section>
	);
}
