import { ChevronDown } from 'lucide-react';
import { Wrap, Heading } from './Section.jsx';
import { t, tm } from '../../lib/i18n/index.js';

export default function Faq() {
	const items = /** @type {{ q: string, a: string }[]} */ (tm('landing.faq.items'));
	return (
		<section id="tanya" className="py-20 sm:py-28">
			<Wrap className="grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
				<div className="lg:sticky lg:top-24 lg:self-start">
					<Heading kicker={t('landing.faq.kicker')} title={t('landing.faq.title')} titleClass="!text-[clamp(2rem,4vw,3.25rem)]" />
				</div>
				<div className="border-t-2 border-gold">
					{items.map((it) => (
						<details key={it.q} className="group border-b border-line">
							<summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left marker:hidden [&::-webkit-details-marker]:hidden">
								<span className="font-display text-[1.3rem] leading-snug font-semibold text-fg sm:text-[1.5rem]">{it.q}</span>
								<ChevronDown className="size-5 shrink-0 text-primary transition group-open:rotate-180" aria-hidden="true" />
							</summary>
							<p className="max-w-2xl pb-6 text-base leading-relaxed text-muted">{it.a}</p>
						</details>
					))}
				</div>
			</Wrap>
		</section>
	);
}
