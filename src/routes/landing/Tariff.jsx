import { useState } from 'react';
import Photo from '../../lib/components/Photo.jsx';
import Button from '../../lib/components/Button.jsx';
import { Wrap, Heading } from './Section.jsx';
import { PACKAGES, ROOM_ADD } from '../../lib/data/dummy.js';
import { formatRupiah } from '../../lib/utils/format.js';
import { t, tm } from '../../lib/i18n/index.js';

const ROOMS = /** @type {const} */ (['quad', 'triple', 'double']);
const ORDER = ['RG9', 'RG12', 'TR12', 'RM14', 'KL9'];

/** Tabel tarif bergaya daftar menu dengan titik penuntun. @param {{ onJoin: () => void }} props */
export default function Tariff({ onJoin }) {
	const [room, setRoom] = useState(/** @type {'quad'|'triple'|'double'} */ ('quad'));
	const items = /** @type {{ name: string, meta: string, hotel: string }[]} */ (tm('landing.price.items'));
	return (
		<section id="paket" className="border-y border-line bg-surface/50 py-20 sm:py-28">
			<Wrap>
				<div className="grid grid-cols-1 gap-12 lg:grid-cols-[19rem_1fr] lg:gap-16 xl:grid-cols-[22rem_1fr]">
					<aside className="order-2 lg:order-1">
						<div className="mx-auto hidden aspect-[3/4] max-w-xs overflow-hidden rounded-[10px] border border-line sm:block lg:max-w-none">
							<Photo name="foto-11" alt={t('landing.price.photoAlt')} sizes="(min-width: 1024px) 22rem, 20rem" position="50% 40%" />
						</div>
						<p className="mt-2 hidden text-xs text-muted sm:block">{t('landing.price.photoCaption')}</p>
						<dl className="perf mt-0 grid grid-cols-1 gap-5 pt-6 text-sm leading-relaxed sm:mt-7">
							<div>
								<dt className="font-semibold text-fg">{t('landing.price.included')}</dt>
								<dd className="mt-1 text-muted">{t('landing.price.includedText')}</dd>
							</div>
							<div>
								<dt className="font-semibold text-fg">{t('landing.price.excluded')}</dt>
								<dd className="mt-1 text-muted">{t('landing.price.excludedText')}</dd>
							</div>
						</dl>
					</aside>
					<div className="order-1 min-w-0 lg:order-2">
						<Heading kicker={t('landing.price.kicker')} title={t('landing.price.title')} titleClass="max-w-3xl" />
						<div role="radiogroup" aria-label={t('landing.price.room')} className="mt-9 flex flex-wrap gap-2">
							{ROOMS.map((r) => (
								<button
									key={r}
									type="button"
									role="radio"
									aria-checked={room === r}
									onClick={() => setRoom(r)}
									className={`h-11 rounded-[10px] border px-4 text-sm font-semibold transition ${room === r ? 'border-gold bg-primary-soft text-primary-soft-fg' : 'border-line text-muted hover:text-fg'}`}
								>
									{t(`landing.price.rooms.${r}`)}
								</button>
							))}
						</div>
						<ul className="mt-6 border-t-2 border-gold">
							{ORDER.map((code, i) => {
								const p = PACKAGES.find((x) => x.code === code);
								const it = items[i];
								return (
									<li key={code} className="border-b border-line py-6">
										<div className="flex items-baseline gap-3">
											<h3 className="font-display text-[1.7rem] leading-tight font-semibold tracking-tight text-fg sm:text-[2.2rem]">{it.name}</h3>
											<span className="mb-1.5 min-w-4 flex-1 self-end border-b-2 border-dotted border-line" aria-hidden="true"></span>
											<p className="font-display text-[1.45rem] font-semibold whitespace-nowrap text-fg tabular-nums sm:text-[2rem]">{formatRupiah(p.price + ROOM_ADD[room])}</p>
										</div>
										<div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-sm text-muted">
											<p>{`${it.meta}. ${it.hotel}.`}</p>
											<p className="text-xs tracking-wide uppercase">{t('landing.price.perPerson')}</p>
										</div>
									</li>
								);
							})}
						</ul>
						<div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
							<p className="max-w-md text-sm text-muted">{t('landing.price.seatsNote')}</p>
							<Button size="lg" onClick={onJoin}>
								{t('landing.hero.ctaJoin')}
							</Button>
						</div>
					</div>
				</div>
			</Wrap>
		</section>
	);
}
