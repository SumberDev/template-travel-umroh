/**
 * Lava metaball (Canvas 2D). Gumpalan emas dan terakota bergerak pelan dan saling melebur di belakang panel teks solid.
 * Medan dihitung di kisi kecil lalu diperbesar CSS (tepi halus). Berhenti saat tak terlihat, diam bila reduced motion.
 */
import { useEffect, useRef } from 'react';
import { useTheme } from '../../lib/stores/theme.js';
import { cssToHex } from '../../lib/three/colors.js';

const BALLS = [
	{ r: 0.34, fx: 0.31, fy: 0.23, px: 0.0, py: 1.1, g: 0 },
	{ r: 0.28, fx: 0.19, fy: 0.37, px: 2.1, py: 0.3, g: 1 },
	{ r: 0.3, fx: 0.27, fy: 0.17, px: 4.0, py: 2.4, g: 0 },
	{ r: 0.24, fx: 0.41, fy: 0.29, px: 1.2, py: 3.3, g: 1 },
	{ r: 0.26, fx: 0.23, fy: 0.33, px: 5.1, py: 4.2, g: 0 }
];
const rgb = (/** @type {number} */ h) => [(h >> 16) & 255, (h >> 8) & 255, h & 255];

export default function Lava({ className = '' }) {
	const ref = useRef(/** @type {HTMLCanvasElement | null} */ (null));
	const { dark } = useTheme();
	const colorsRef = useRef({ a: [200, 160, 70], b: [190, 100, 60] });
	const redraw = useRef(() => {});

	useEffect(() => {
		const s = getComputedStyle(document.documentElement);
		colorsRef.current = { a: rgb(cssToHex(s.getPropertyValue('--c1').trim())), b: rgb(cssToHex(s.getPropertyValue('--c2').trim())) };
		redraw.current();
	}, [dark]);

	useEffect(() => {
		const cv = ref.current;
		if (!cv) return;
		const ctx = cv.getContext('2d');
		if (!ctx) return;
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let raf = 0;
		let visible = false;
		let W = 0;
		let H = 0;
		let img = /** @type {ImageData | null} */ (null);
		let last = 0;
		const t0 = performance.now();

		const size = () => {
			const r = cv.getBoundingClientRect();
			W = Math.max(24, Math.round(r.width / 9));
			H = Math.max(12, Math.round(r.height / 9));
			cv.width = W;
			cv.height = H;
			img = ctx.createImageData(W, H);
		};
		const draw = (/** @type {number} */ t) => {
			if (!img) return;
			const { a, b } = colorsRef.current;
			const m = Math.min(W, H);
			const pos = BALLS.map((o) => ({
				x: (0.5 + 0.42 * Math.sin(t * o.fx + o.px)) * W,
				y: (0.5 + 0.4 * Math.sin(t * o.fy + o.py)) * H,
				r2: (o.r * m) ** 2 * 1.5,
				g: o.g
			}));
			const d = img.data;
			let i = 0;
			for (let y = 0; y < H; y++) {
				for (let x = 0; x < W; x++) {
					let f0 = 0;
					let f1 = 0;
					for (const p of pos) {
						const dx = x - p.x;
						const dy = y - p.y;
						const v = p.r2 / (dx * dx + dy * dy + 1);
						if (p.g) f1 += v;
						else f0 += v;
					}
					const f = f0 + f1;
					const al = Math.max(0, Math.min(1, (f - 0.85) / 0.35));
					const k = f1 / (f || 1);
					d[i] = a[0] + (b[0] - a[0]) * k;
					d[i + 1] = a[1] + (b[1] - a[1]) * k;
					d[i + 2] = a[2] + (b[2] - a[2]) * k;
					d[i + 3] = al * 255;
					i += 4;
				}
			}
			ctx.putImageData(img, 0, 0);
		};
		redraw.current = () => draw(reduced ? 3 : (performance.now() - t0) / 1000);
		const loop = (/** @type {number} */ now) => {
			raf = 0;
			if (!visible) return;
			if (now - last > 40) {
				last = now;
				draw((now - t0) / 1000);
			}
			raf = requestAnimationFrame(loop);
		};
		size();
		draw(3);
		const io = new IntersectionObserver(([e]) => {
			visible = e.isIntersecting;
			if (visible && !reduced && !raf) raf = requestAnimationFrame(loop);
		});
		io.observe(cv);
		const ro = new ResizeObserver(() => {
			size();
			draw(reduced ? 3 : (performance.now() - t0) / 1000);
		});
		ro.observe(cv);
		return () => {
			io.disconnect();
			ro.disconnect();
			cancelAnimationFrame(raf);
			redraw.current = () => {};
		};
	}, []);

	return <canvas ref={ref} className={`absolute inset-0 size-full opacity-[0.55] dark:opacity-[0.5] ${className}`} aria-hidden="true"></canvas>;
}
