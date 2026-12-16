/** Wadah bagian landing dengan kicker bergaris emas dan judul serif. */
export const Wrap = ({ className = '', children, ...rest }) => (
	<div className={`mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12 ${className}`} {...rest}>
		{children}
	</div>
);

/** @param {{ kicker: string, title: string, className?: string, titleClass?: string, children?: import('react').ReactNode, id?: string }} props */
export function Heading({ kicker, title, className = '', titleClass = '', id }) {
	return (
		<div className={className}>
			<p className="flex items-center gap-3 text-xs font-semibold tracking-[0.14em] text-primary uppercase">
				<span className="h-px w-10 bg-gold" aria-hidden="true"></span>
				{kicker}
			</p>
			<h2 id={id} className={`font-display mt-4 text-[clamp(2.25rem,5.2vw,4.25rem)] leading-[0.98] font-semibold tracking-[-0.02em] text-fg ${titleClass}`}>
				{title}
			</h2>
		</div>
	);
}
