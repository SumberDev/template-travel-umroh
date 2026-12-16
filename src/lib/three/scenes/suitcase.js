/**
 * Adegan 3D: satu koper kabin keras berbevel dengan roda, gagang teleskopik, dan tiket boarding terselip di sabuk.
 * Semua geometri prosedural, pantulan dari RoomEnvironment, bayangan kontak berupa plane bergradien (tanpa shadow map).
 */
import {
	ACESFilmicToneMapping,
	CanvasTexture,
	CatmullRomCurve3,
	Color,
	CylinderGeometry,
	DirectionalLight,
	Group,
	HemisphereLight,
	Mesh,
	MeshBasicMaterial,
	MeshPhysicalMaterial,
	MeshStandardMaterial,
	PerspectiveCamera,
	PlaneGeometry,
	PMREMGenerator,
	Scene,
	SRGBColorSpace,
	TubeGeometry,
	Vector3,
	WebGLRenderer
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const GOLD = 0xc9a24a;

/** Tekstur tiket boarding (kanvas 2D, tanpa file luar). */
function ticketTexture() {
	const c = document.createElement('canvas');
	c.width = 256;
	c.height = 512;
	const g = c.getContext('2d');
	g.fillStyle = '#f3ead6';
	g.fillRect(0, 0, 256, 512);
	g.fillStyle = '#b8892f';
	g.fillRect(0, 0, 256, 84);
	g.fillStyle = '#fff6e0';
	g.font = '700 34px Georgia, serif';
	g.fillText('RIHLAH', 22, 54);
	g.fillStyle = '#3a3124';
	g.font = '600 20px sans-serif';
	g.fillText('CGK', 22, 128);
	g.fillText('MED', 150, 128);
	g.fillRect(96, 120, 46, 2);
	g.font = '500 14px sans-serif';
	g.fillText('12 DES  21.40', 22, 160);
	g.fillText('KURSI 24A', 22, 184);
	g.strokeStyle = '#a99a78';
	g.setLineDash([6, 6]);
	g.lineWidth = 2;
	g.beginPath();
	g.moveTo(0, 214);
	g.lineTo(256, 214);
	g.stroke();
	g.setLineDash([]);
	g.fillStyle = '#2b251c';
	let x = 22;
	let i = 0;
	while (x < 234) {
		const w = 2 + ((i * 7) % 4);
		g.fillRect(x, 240, w, 190);
		x += w + 3 + ((i * 3) % 3);
		i++;
	}
	const tex = new CanvasTexture(c);
	tex.colorSpace = SRGBColorSpace;
	tex.anisotropy = 4;
	return tex;
}

function shadowTexture() {
	const c = document.createElement('canvas');
	c.width = c.height = 128;
	const g = c.getContext('2d');
	const grd = g.createRadialGradient(64, 64, 4, 64, 64, 62);
	grd.addColorStop(0, 'rgba(0,0,0,0.55)');
	grd.addColorStop(0.6, 'rgba(0,0,0,0.18)');
	grd.addColorStop(1, 'rgba(0,0,0,0)');
	g.fillStyle = grd;
	g.fillRect(0, 0, 128, 128);
	return new CanvasTexture(c);
}

const luminance = (/** @type {number} */ hex) => (((hex >> 16) & 255) * 0.299 + ((hex >> 8) & 255) * 0.587 + (hex & 255) * 0.114) / 255;

export default function createScene(/** @type {HTMLCanvasElement} */ canvas, /** @type {any} */ opts) {
	const { context, width, height, dpr, colors, reducedMotion } = opts;
	const renderer = new WebGLRenderer({ canvas, context, antialias: true, alpha: true });
	renderer.toneMapping = ACESFilmicToneMapping;
	renderer.toneMappingExposure = 1.05;
	renderer.outputColorSpace = SRGBColorSpace;
	renderer.setPixelRatio(dpr);
	renderer.setSize(width, height, false);
	renderer.setClearColor(0x000000, 0);

	const scene = new Scene();
	const pmrem = new PMREMGenerator(renderer);
	const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
	scene.environment = envTex;
	scene.environmentIntensity = 0.85;

	const camera = new PerspectiveCamera(28, width / Math.max(1, height), 0.1, 50);
	const target = new Vector3(0, 0.28, 0);

	const key = new DirectionalLight(0xfff0d4, 2.4);
	key.position.set(3, 4, 4);
	const rim = new DirectionalLight(0xffd79a, 1.4);
	rim.position.set(-4, 2.5, -3);
	scene.add(key, rim, new HemisphereLight(0xfff4e0, 0x2a2118, 0.35));

	/** @type {any[]} */
	const disposables = [envTex];
	const track = (/** @type {any} */ o) => (disposables.push(o), o);

	const shell = track(new MeshPhysicalMaterial({ color: 0x2d2925, roughness: 0.36, metalness: 0.12, clearcoat: 0.6, clearcoatRoughness: 0.25 }));
	const rib = track(new MeshPhysicalMaterial({ color: 0x3a342e, roughness: 0.32, metalness: 0.15, clearcoat: 0.5 }));
	const gold = track(new MeshStandardMaterial({ color: GOLD, roughness: 0.3, metalness: 1 }));
	const brushed = track(new MeshStandardMaterial({ color: 0xcfc6b4, roughness: 0.42, metalness: 1 }));
	const rubber = track(new MeshStandardMaterial({ color: 0x15130f, roughness: 0.85, metalness: 0 }));
	const belt = track(new MeshStandardMaterial({ color: 0xa5502f, roughness: 0.6, metalness: 0 }));
	const paper = track(new MeshStandardMaterial({ map: track(ticketTexture()), roughness: 0.9, metalness: 0 }));

	const bag = new Group();
	scene.add(bag);
	const add = (/** @type {any} */ geo, /** @type {any} */ mat, /** @type {number[]} */ p = [0, 0, 0]) => {
		const m = new Mesh(track(geo), mat);
		m.position.set(p[0], p[1], p[2]);
		bag.add(m);
		return m;
	};

	// Cangkang keras dan garis engsel emas di tengah ketebalan.
	add(new RoundedBoxGeometry(1, 1.5, 0.62, 8, 0.11), shell);
	add(new RoundedBoxGeometry(1.012, 1.512, 0.035, 4, 0.016), gold);
	// Alur vertikal di muka depan dan belakang.
	for (const side of [1, -1]) {
		for (let i = -3; i <= 3; i++) {
			add(new RoundedBoxGeometry(0.035, 1.28, 0.03, 2, 0.012), rib, [i * 0.115, 0.02, side * 0.31]);
		}
	}
	// Sabuk terakota melingkar bodi bagian bawah.
	add(new RoundedBoxGeometry(1.03, 0.09, 0.65, 4, 0.025), belt, [0, -0.22, 0]);
	add(new RoundedBoxGeometry(0.1, 0.12, 0.02, 3, 0.012), gold, [0.28, -0.22, 0.328]);

	// Tiket boarding terselip di bawah sabuk, mencuat ke atas.
	const ticket = add(new RoundedBoxGeometry(0.36, 0.74, 0.008, 1, 0.003), paper, [-0.2, 0.06, 0.318]);
	ticket.rotation.z = 0.07;

	// Pegangan atas (tube dari kurva) dengan penyangga emas.
	const topCurve = new CatmullRomCurve3([new Vector3(-0.17, 0.74, 0), new Vector3(-0.15, 0.84, 0), new Vector3(0, 0.88, 0), new Vector3(0.15, 0.84, 0), new Vector3(0.17, 0.74, 0)]);
	add(new TubeGeometry(topCurve, 24, 0.026, 12, false), rubber);
	add(new CylinderGeometry(0.04, 0.04, 0.025, 20), gold, [-0.17, 0.745, 0]);
	add(new CylinderGeometry(0.04, 0.04, 0.025, 20), gold, [0.17, 0.745, 0]);

	// Gagang teleskopik: dua batang, dua ruas, palang genggam.
	for (const sx of [-0.26, 0.26]) {
		add(new CylinderGeometry(0.024, 0.024, 0.42, 16), brushed, [sx, 0.93, -0.12]);
		add(new CylinderGeometry(0.03, 0.03, 0.12, 16), gold, [sx, 0.765, -0.12]);
	}
	add(new RoundedBoxGeometry(0.6, 0.075, 0.1, 4, 0.032), rubber, [0, 1.165, -0.12]);
	add(new RoundedBoxGeometry(0.52, 0.02, 0.02, 2, 0.008), gold, [0, 1.2, -0.12]);

	// Empat roda dengan rumah roda emas.
	for (const sx of [-0.36, 0.36]) {
		for (const sz of [-0.2, 0.2]) {
			add(new RoundedBoxGeometry(0.14, 0.1, 0.16, 3, 0.03), rib, [sx, -0.78, sz]);
			const w = add(new CylinderGeometry(0.075, 0.075, 0.06, 24), rubber, [sx, -0.85, sz]);
			w.rotation.z = Math.PI / 2;
			const hub = add(new CylinderGeometry(0.035, 0.035, 0.068, 16), gold, [sx, -0.85, sz]);
			hub.rotation.z = Math.PI / 2;
		}
	}

	// Bayangan kontak.
	const shadow = new Mesh(track(new PlaneGeometry(2.6, 1.8)), track(new MeshBasicMaterial({ map: track(shadowTexture()), transparent: true, depthWrite: false })));
	shadow.rotation.x = -Math.PI / 2;
	shadow.position.set(0, -0.93, 0);
	scene.add(shadow);

	bag.rotation.y = -0.55;

	let px = 0;
	let py = 0;
	let tx = 0;
	let ty = 0;
	let lastT = 0;

	function applyColors(/** @type {any} */ c) {
		const dark = luminance(c.page) < 0.5;
		shell.color = new Color(dark ? 0xc7b79a : 0x2d2925);
		rib.color = new Color(dark ? 0xb3a284 : 0x3a342e);
		rubber.color = new Color(dark ? 0x26221b : 0x15130f);
		belt.color = new Color(dark ? 0xc8643c : 0xa5502f);
		key.intensity = dark ? 2.1 : 2.4;
		shadow.material.opacity = dark ? 0.9 : 0.7;
	}
	applyColors(colors);

	function fit() {
		const aspect = camera.aspect;
		const vf = (camera.fov * Math.PI) / 180;
		const needH = 2.75;
		const needW = 1.75;
		const dist = Math.max(needH / 2 / Math.tan(vf / 2), needW / 2 / (Math.tan(vf / 2) * aspect));
		camera.position.set(0, target.y + 0.35, dist);
		camera.lookAt(target);
		camera.updateProjectionMatrix();
	}
	fit();

	return {
		render(/** @type {number} */ time) {
			const dt = Math.min(0.1, Math.max(0, time - lastT));
			lastT = time;
			const k = reducedMotion ? 1 : 1 - Math.exp(-dt * 5);
			px += (tx - px) * k;
			py += (ty - py) * k;
			const sway = reducedMotion ? 0 : Math.sin(time * 0.55) * 0.1;
			bag.rotation.y = -0.55 + sway + px * 0.5;
			bag.rotation.x = py * 0.12;
			bag.position.y = reducedMotion ? 0 : Math.sin(time * 0.9) * 0.012;
			renderer.render(scene, camera);
		},
		resize(/** @type {number} */ w, /** @type {number} */ h) {
			if (!w || !h) return;
			renderer.setSize(w, h, false);
			camera.aspect = w / h;
			fit();
		},
		setColors(/** @type {any} */ c) {
			applyColors(c);
		},
		pointer(/** @type {number} */ x, /** @type {number} */ y) {
			tx = Math.max(-1, Math.min(1, x));
			ty = Math.max(-1, Math.min(1, y));
		},
		dispose() {
			for (const d of disposables) d.dispose?.();
			pmrem.dispose();
			renderer.dispose();
		}
	};
}
