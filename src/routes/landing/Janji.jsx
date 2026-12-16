import { useEffect, useRef, useState } from 'react';
import Photo from '../../lib/components/Photo.jsx';
import { Wrap, Heading } from './Section.jsx';
import { t, tm } from '../../lib/i18n/index.js';

/** Foto per janji (urutan sama dengan landing.promise.items). */
const SHOTS = [
	{ name: 'foto-02', pos: '38% 40%' },
	{ name: 'foto-01', pos: '30% 50%' },
	{ name: 'foto-05', pos: '60% 55%' },
	{ name: 'foto-09', pos: '50% 50%' },
	{ name: 'foto-10', pos: '50% 38%' }
];

/** Daftar janji dengan foto sticky yang berganti mengikuti janji yang sedang dibaca. */
export default function Janji() {
	const items = /** @type {{ title: string, text: string, alt: string }[]} */ (tm('landing.promise.items'));
	const [active, setActive] = useState(0);
	const refs = useRef(/** @type {(HTMLElement | null)[]} */ ([]));

	useEffect(() => {
		const io = new IntersectionObserver(
			(entries) => {
				for (const e of entries) if (e.isIntersecting) setActive(Number(/** @type {HTMLElement} */ (e.target).dataset.i));
			},
			{ rootMargin: '-42% 0px -42% 0px' }
		);
		for (const el of refs.current) if (el) io.observe(el);
		return () => io.disconnect();
	}, []);

	return (
		<section id="janji" className="py-20 sm:py-28">
			<Wrap>
				<div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16">
					<Heading kicker={t('landing.promise.kicker')} title={t('landing.promise.title')} />
					<p className="max-w-md text-base leading-relaxed text-muted lg:pb-2">{t('landing.promise.intro')}</p>
				</div>
				<div className="mt-14 grid grid-cols-1 gap-x-16 lg:grid-cols-[1.15fr_0.85fr]">
					<ol>
						{items.map((it, i) => (
							<li
								key={it.title}
								data-i={i}
								ref={(el) => {
									refs.current[i] = el;
								}}
								onMouseEnter={() => setActive(i)}
								onFocus={() => setActive(i)}
								className="border-t border-line py-8 first:border-t-2 first:border-t-gold sm:py-10 lg:min-h-[19rem] lg:py-12"
							>
								<p className="text-xs font-semibold tracking-[0.12em] text-primary tabular-nums">{`${i + 1} / ${items.length}`}</p>
								<h3 className={`font-display mt-3 text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.02] font-semibold tracking-[-0.015em] transition-colors ${active === i ? 'lg:text-fg' : 'lg:text-fg/55'}`}>{it.title}</h3>
								<p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-[1.0625rem]">{it.text}</p>
								<div className="mt-6 aspect-[16/10] overflow-hidden rounded-[10px] border border-line lg:hidden">
									<Photo name={SHOTS[i].name} alt={it.alt} sizes="(min-width: 640px) 90vw, 100vw" position={SHOTS[i].pos} />
								</div>
							</li>
						))}
					</ol>
					<div className="relative hidden lg:block">
						<div className="sticky top-24">
							<div className="relative aspect-[4/5] overflow-hidden rounded-[10px] border border-line bg-surface-2">
								{items.map((it, i) => (
									<div key={it.title} className={`absolute inset-0 transition-opacity duration-500 ${active === i ? 'opacity-100' : 'opacity-0'}`} aria-hidden={active !== i}>
										<Photo name={SHOTS[i].name} alt={it.alt} sizes="40vw" position={SHOTS[i].pos} />
									</div>
								))}
								<p className="absolute bottom-3 left-3 rounded-[6px] bg-ink px-2.5 py-1 text-xs font-medium text-[oklch(0.95_0.01_85)]">{t('landing.promise.photoNote')}</p>
							</div>
						</div>
					</div>
				</div>
			</Wrap>
		</section>
	);
}
