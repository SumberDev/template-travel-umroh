import { ArrowDown } from 'lucide-react';
import ThreeCanvas from '../../lib/three/ThreeCanvas.jsx';
import StarPattern from '../../lib/components/StarPattern.jsx';
import Button from '../../lib/components/Button.jsx';
import { t } from '../../lib/i18n/index.js';

const loadScene = () => import('../../lib/three/scenes/suitcase.js');

/** Koper SVG statis (fallback tanpa WebGL / saat memuat). */
function BagFallback() {
	return (
		<svg viewBox="0 0 120 150" className="size-full" aria-hidden="true">
			<rect x="38" y="6" width="44" height="14" rx="4" fill="none" stroke="var(--muted)" strokeWidth="3" />
			<rect x="22" y="22" width="76" height="106" rx="14" fill="var(--fg)" opacity="0.88" />
			<rect x="21" y="72" width="78" height="7" fill="var(--gold)" />
			<rect x="22" y="94" width="76" height="9" fill="var(--accent)" />
			<rect x="46" y="46" width="22" height="40" rx="2" fill="#f3ead6" transform="rotate(4 57 66)" />
			<circle cx="34" cy="136" r="6" fill="var(--fg)" />
			<circle cx="86" cy="136" r="6" fill="var(--fg)" />
		</svg>
	);
}

/** Hero manifesto: janji pemilik dalam huruf raksasa, koper 3D kecil sebagai tanda baca di antara kata. @param {{ onJoin: () => void }} props */
export default function Hero({ onJoin }) {
	return (
		<section className="relative overflow-hidden border-b border-line">
			<StarPattern className="text-gold opacity-[0.1]" size={96} />
			<div className="relative mx-auto w-full max-w-[1360px] px-5 pt-10 pb-14 sm:px-8 sm:pt-14 lg:px-12 lg:pt-16 lg:pb-16">
				<h1 className="font-display text-[clamp(3.6rem,14.4vw,13rem)] leading-[0.88] font-semibold tracking-[-0.035em] text-fg">
					<span className="block">{t('landing.hero.line1').split(' ').slice(0, 2).join(' ')}</span>{' '}
					<span className="flex items-center gap-[0.12em] lg:pl-[0.9em]">
						<span>{t('landing.hero.line1').split(' ').slice(2).join(' ')}</span>
						<span className="relative inline-block h-[1.02em] w-[1.1em] shrink-0 translate-y-[0.02em]">
							<ThreeCanvas load={loadScene} label={t('landing.hero.glyph')} className="size-full" fallback={<BagFallback />} />
						</span>
					</span>{' '}
					<span className="block text-primary">{t('landing.hero.line2')}</span>
				</h1>
				<div className="mt-9 grid grid-cols-1 gap-8 lg:mt-12 lg:grid-cols-[minmax(0,40rem)_1fr] lg:items-end">
					<p className="text-[1.0625rem] leading-relaxed text-muted sm:text-lg">{t('landing.hero.sub')}</p>
					<div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
						<Button href="#paket" size="lg" variant="outline" className="gap-2">
							{t('landing.hero.ctaPrice')}
							<ArrowDown className="size-4" aria-hidden="true" />
						</Button>
						<Button size="lg" onClick={onJoin}>
							{t('landing.hero.ctaJoin')}
						</Button>
					</div>
				</div>
				<p className="perf mt-10 pt-4 text-sm text-muted">{t('landing.hero.address')}</p>
			</div>
		</section>
	);
}
