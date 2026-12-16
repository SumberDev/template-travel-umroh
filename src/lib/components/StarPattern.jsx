/** Pola bintang delapan (dua persegi bersilang) sebagai latar dekoratif. Warna mengikuti currentColor. */
import { useId } from 'react';

/** @param {{ className?: string, size?: number }} props */
export default function StarPattern({ className = '', size = 84 }) {
	const id = useId();
	const s = size;
	const c = s / 2;
	const a = s * 0.26;
	return (
		<svg className={`pointer-events-none absolute inset-0 size-full ${className}`} aria-hidden="true">
			<defs>
				<pattern id={id} width={s} height={s} patternUnits="userSpaceOnUse">
					<rect x={c - a} y={c - a} width={a * 2} height={a * 2} fill="none" stroke="currentColor" strokeWidth="1" />
					<rect x={c - a} y={c - a} width={a * 2} height={a * 2} fill="none" stroke="currentColor" strokeWidth="1" transform={`rotate(45 ${c} ${c})`} />
					<circle cx="0" cy="0" r="2" fill="currentColor" />
					<circle cx={s} cy="0" r="2" fill="currentColor" />
					<circle cx="0" cy={s} r="2" fill="currentColor" />
					<circle cx={s} cy={s} r="2" fill="currentColor" />
				</pattern>
			</defs>
			<rect width="100%" height="100%" fill={`url(#${id})`} />
		</svg>
	);
}
