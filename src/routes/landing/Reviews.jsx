import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Wrap } from './Section.jsx';
import { t, tm } from '../../lib/i18n/index.js';

/** Satu ulasan besar yang bisa digulir, dengan "stub tiket" pemberi ulasan. */
export default function Reviews() {
	const items = /** @type {{ quote: string, name: string, city: string, trip: string, seat: string }[]} */ (tm('landing.reviews.items'));
	const [i, setI] = useState(0);
	const cur = items[i];
	const go = (/** @type {number} */ d) => setI((x) => (x + d + items.length) % items.length);
	return (
		<section id="ulasan" className="border-y border-line bg-surface/50 py-20 sm:py-28">
			<Wrap>
				<p className="flex items-center gap-3 text-xs font-semibold tracking-[0.14em] text-primary uppercase">
					<span className="h-px w-10 bg-gold" aria-hidden="true"></span>
					{t('landing.reviews.kicker')}
				</p>
				<div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_20rem] lg:items-end lg:gap-16">
					<figure key={i} className="sd-fade min-w-0">
						<span className="font-display block h-12 text-[7rem] leading-[0.8] font-semibold text-gold select-none" aria-hidden="true">
							{'“'}
						</span>
						<blockquote className="font-display text-[clamp(1.75rem,3.9vw,3.25rem)] leading-[1.12] font-medium tracking-[-0.012em] text-fg">{cur.quote}</blockquote>
					</figure>
					<div key={`s${i}`} className="sd-fade stub rounded-[10px] border border-line bg-surface p-5 [--stub-x:100%]">
						<p className="text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">{t('landing.reviews.seat')}</p>
						<p className="font-display text-[2.6rem] leading-none font-semibold text-primary tabular-nums">{cur.seat}</p>
						<div className="perf my-4"></div>
						<p className="text-base font-semibold text-fg">{cur.name}</p>
						<p className="text-sm text-muted">{cur.city}</p>
						<p className="mt-2 text-sm text-fg">{cur.trip}</p>
					</div>
				</div>
				<div className="mt-10 flex items-center gap-3">
					<button type="button" onClick={() => go(-1)} aria-label={t('landing.reviews.prev')} className="grid size-11 place-items-center rounded-[10px] border border-line text-fg hover:bg-surface-2">
						<ArrowLeft className="size-4" aria-hidden="true" />
					</button>
					<button type="button" onClick={() => go(1)} aria-label={t('landing.reviews.next')} className="grid size-11 place-items-center rounded-[10px] border border-line text-fg hover:bg-surface-2">
						<ArrowRight className="size-4" aria-hidden="true" />
					</button>
					<div className="ml-3 flex items-center" role="group" aria-label={t('landing.reviews.pick')}>
						{items.map((it, n) => (
							<button key={it.name} type="button" onClick={() => setI(n)} aria-label={it.name} aria-current={n === i} className="grid h-11 w-8 place-items-center">
								<span className={`block h-1.5 rounded-full transition-all ${n === i ? 'w-7 bg-gold' : 'w-3 bg-line'}`}></span>
							</button>
						))}
					</div>
				</div>
			</Wrap>
		</section>
	);
}
