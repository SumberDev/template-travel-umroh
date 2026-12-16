/**
 * Foto stok dari static/photos. Versi 800 dipakai di layar kecil lewat srcset, ukuran asli dipasang agar tidak ada layout shift.
 */
import { asset } from '../utils/paths.js';

/** Dimensi asli per foto: [lebar penuh, tinggi penuh, lebar versi kecil]. */
export const PHOTOS = {
	'foto-01': [1280, 753, 800],
	'foto-02': [1280, 853, 800],
	'foto-05': [1280, 855, 800],
	'foto-09': [854, 1280, 534],
	'foto-10': [853, 1280, 534],
	'foto-11': [848, 1280, 530]
};

/** @param {{ name: keyof typeof PHOTOS, alt: string, sizes?: string, eager?: boolean, className?: string, position?: string }} props */
export default function Photo({ name, alt, sizes = '(min-width: 1024px) 40vw, 100vw', eager = false, className = '', position = '50% 50%' }) {
	const [w, h, sw] = PHOTOS[name];
	return (
		<img
			src={asset(`/photos/${name}.webp`)}
			srcSet={`${asset(`/photos/${name}-800.webp`)} ${sw}w, ${asset(`/photos/${name}.webp`)} ${w}w`}
			sizes={sizes}
			width={w}
			height={h}
			alt={alt}
			loading={eager ? 'eager' : 'lazy'}
			decoding="async"
			className={`ph size-full object-cover ${className}`}
			style={{ objectPosition: position }}
		/>
	);
}
