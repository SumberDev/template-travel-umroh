/**
 * Data contoh Rihlah Umroh, dibuat DETERMINISTIK (seeded) supaya tampilan stabil di setiap muat ulang.
 * Ganti dengan data dari API Anda. Semua nama, paspor, dan nomor telepon adalah fiktif.
 */

/** Tanggal acuan data contoh (bukan new Date(), supaya deterministik). */
export const REF_DATE = new Date('2026-12-16T09:00:00+07:00');
const DAY = 86400000;

/** @param {number} seed */
export function createRng(seed = 1) {
	let a = seed >>> 0 || 1;
	const next = () => {
		a = (a + 0x6d2b79f5) >>> 0;
		let t = a;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
	const rng = {
		next,
		int: (/** @type {number} */ min, /** @type {number} */ max) => Math.floor(next() * (max - min + 1)) + min,
		float: (/** @type {number} */ min, /** @type {number} */ max) => next() * (max - min) + min,
		bool: (p = 0.5) => next() < p,
		/** @template T @param {readonly T[]} arr @returns {T} */
		pick: (arr) => arr[Math.floor(next() * arr.length)],
		/** @template T @param {readonly T[]} arr @param {number[]} weights @returns {T} */
		weighted: (arr, weights) => {
			const total = weights.reduce((s, w) => s + w, 0);
			let r = next() * total;
			for (let i = 0; i < arr.length; i++) {
				r -= weights[i];
				if (r <= 0) return arr[i];
			}
			return arr[arr.length - 1];
		},
		digits: (/** @type {number} */ len) => Array.from({ length: len }, () => Math.floor(next() * 10)).join('')
	};
	return rng;
}

const MALE = ['Ahmad', 'Hasan', 'Ridwan', 'Syamsul', 'Abdul', 'Hendra', 'Yusuf', 'Imam', 'Fauzi', 'Bambang', 'Rahmat', 'Zainal', 'Taufik', 'Salim', 'Slamet', 'Darmawan'];
const FEMALE = ['Siti', 'Nurhayati', 'Aisyah', 'Fatimah', 'Khadijah', 'Rukmini', 'Sumiati', 'Halimah', 'Zubaidah', 'Masitoh', 'Ratna', 'Hartini', 'Maryam', 'Lilis', 'Sulastri', 'Wardah'];
const FAMILY = ['Hidayat', 'Rahman', 'Santoso', 'Wibowo', 'Nasution', 'Siregar', 'Lubis', 'Hakim', 'Fauzi', 'Kusuma', 'Pratama', 'Yahya', 'Amrullah', 'Syarif', 'Harahap', 'Effendi', 'Munir', 'Saleh'];
export const CITIES = ['Jakarta Timur', 'Bekasi', 'Depok', 'Bogor', 'Tangerang', 'Bandung', 'Karawang', 'Cirebon', 'Serang', 'Jakarta Selatan'];
export const MUTHAWIF = ['Ust. Hamzah Fauzi', 'Ust. Salman Rasyid', 'Ust. Ilham Nurdin', 'Ust. Zaki Mubarak'];

/** Paket dasar. price = harga per orang, kamar quad (empat orang). */
export const PACKAGES = [
	{ code: 'RG9', days: 9, price: 32900000, makkah: 'Sakinah Tower', madinah: 'Anwar Residence', star: 4, airline: 'Samudra Air', extra: '' },
	{ code: 'RG12', days: 12, price: 36500000, makkah: 'Sakinah Tower', madinah: 'Anwar Residence', star: 4, airline: 'Samudra Air', extra: '' },
	{ code: 'TR12', days: 12, price: 44900000, makkah: 'Sakinah Tower', madinah: 'Taibah Grand', star: 5, airline: 'Samudra Air', extra: 'Istanbul 3 malam' },
	{ code: 'RM14', days: 14, price: 58500000, makkah: 'Menara Zamrud', madinah: 'Taibah Grand', star: 5, airline: 'Langit Timur Air', extra: 'Ramadan' },
	{ code: 'KL9', days: 9, price: 33900000, makkah: 'Sakinah Tower', madinah: 'Anwar Residence', star: 4, airline: 'Samudra Air', extra: 'Kamar keluarga' }
];
export const ROOM_ADD = { quad: 0, triple: 1750000, double: 3500000 };

const iso = (/** @type {Date} */ d) => d.toISOString();
const at = (/** @type {string} */ ymd) => new Date(`${ymd}T09:00:00+07:00`);

/** Periode paket (kolom Paket Umroh): 26 baris, kombinasi paket x bulan. */
export function makePackageRows() {
	const rng = createRng(31);
	const starts = ['2027-01-08', '2027-01-22', '2027-02-05', '2027-02-19', '2027-03-05', '2027-03-19', '2027-04-02', '2027-04-23', '2027-05-14', '2027-06-04', '2027-06-25', '2026-12-20', '2026-12-28'];
	/** @type {any[]} */
	const rows = [];
	let n = 1;
	const pairs = [[0, 2], [1, 4], [0, 1], [2, 4]];
	for (const [di, s] of starts.entries()) {
		const picks = pairs[di % pairs.length].map((k) => PACKAGES[k]);
		for (const p of picks) {
			const quota = p.code === 'RM14' ? 30 : 40;
			const filled = Math.min(quota, rng.int(Math.round(quota * 0.3), quota));
			const left = quota - filled;
			rows.push({
				id: `PK-${s.slice(2, 4)}${s.slice(5, 7)}-${String(n).padStart(2, '0')}`,
				pkg: p.code,
				start: iso(at(s)),
				days: p.days,
				makkah: p.makkah,
				madinah: p.madinah,
				airline: p.airline,
				price: p.price + (rng.bool(0.3) ? 500000 : 0),
				quota,
				filled,
				status: left === 0 ? 'full' : left <= 5 ? 'few' : 'open'
			});
			n++;
		}
	}
	// Ramadan 2027 (sekitar Februari-Maret)
	rows.push({ id: 'PK-2702-90', pkg: 'RM14', start: iso(at('2027-02-26')), days: 14, makkah: 'Menara Zamrud', madinah: 'Taibah Grand', airline: 'Langit Timur Air', price: 58500000, quota: 30, filled: 27, status: 'few' });
	return rows.slice(0, 27);
}

/** Grup keberangkatan. */
export function makeDepartures() {
	const rng = createRng(47);
	const list = [
		['2026-11-30', 'RG9', 'arrived'],
		['2026-12-12', 'TR12', 'departed'],
		['2026-12-20', 'RG9', 'manifest'],
		['2026-12-28', 'KL9', 'manifest'],
		['2027-01-08', 'RG12', 'scheduled'],
		['2027-01-22', 'RG9', 'scheduled'],
		['2027-02-05', 'TR12', 'scheduled'],
		['2027-02-19', 'RG12', 'scheduled'],
		['2027-02-26', 'RM14', 'scheduled'],
		['2027-03-05', 'RG9', 'scheduled'],
		['2027-03-19', 'KL9', 'delayed'],
		['2027-04-02', 'RG12', 'scheduled'],
		['2027-04-23', 'TR12', 'scheduled'],
		['2027-05-14', 'RG9', 'scheduled'],
		['2027-06-04', 'RG12', 'scheduled'],
		['2027-06-25', 'RG9', 'scheduled']
	];
	return list.map(([date, pkg, status], i) => {
		const p = PACKAGES.find((x) => x.code === pkg);
		const quota = pkg === 'RM14' ? 30 : 42;
		const past = status === 'arrived' || status === 'departed';
		const filled = past ? quota - rng.int(0, 2) : status === 'manifest' ? quota - rng.int(0, 4) : Math.max(6, Math.round(quota * Math.max(0.2, 1 - i * 0.065)) - rng.int(0, 5));
		return {
			id: `RH-${date.slice(2, 4)}${date.slice(5, 7)}${String.fromCharCode(65 + (i % 4))}`,
			date: iso(at(date)),
			pkg,
			days: p.days,
			muthawif: MUTHAWIF[i % MUTHAWIF.length],
			quota,
			filled,
			status,
			flight: `SA ${rng.int(710, 790)}`,
			gate: `CGK T${rng.int(2, 3)}`
		};
	});
}

export const DEPARTURES = makeDepartures();
/** Tiga keberangkatan aktif terdekat (untuk denah kursi dan landing). */
export const NEXT_DEPARTURES = DEPARTURES.filter((d) => d.status === 'manifest' || d.status === 'scheduled').slice(0, 4);

/** Jamaah. docs: ok | wip | missing. */
export function makeJamaah(count = 72, seed = 61) {
	const rng = createRng(seed);
	const upcoming = DEPARTURES.filter((d) => d.status !== 'arrived');
	/** @type {any[]} */
	const out = [];
	for (let i = 0; i < count; i++) {
		const female = rng.bool(0.52);
		const first = rng.pick(female ? FEMALE : MALE);
		const last = rng.pick(FAMILY);
		const dep = rng.weighted(upcoming, upcoming.map((d, k) => (d.status === 'departed' ? 2 : d.status === 'manifest' ? 6 : Math.max(2, 8 - k))));
		const age = rng.int(34, 78);
		const mahramNeeded = female && age < 45;
		const departed = dep.status === 'departed';
		const near = dep.status === 'manifest' || departed;
		const passport = near ? rng.weighted(['ok', 'wip'], [9, 1]) : rng.weighted(['ok', 'wip', 'missing'], [6, 3, 1]);
		const visa = departed ? 'ok' : near ? rng.weighted(['ok', 'wip', 'missing'], [6, 3, 1]) : rng.weighted(['ok', 'wip', 'missing'], [1, 3, 6]);
		const mening = rng.weighted(['ok', 'wip', 'missing'], near ? [8, 1, 1] : [4, 2, 4]);
		const book = rng.weighted(['ok', 'wip', 'missing'], near ? [8, 1, 1] : [5, 2, 3]);
		const photo = rng.weighted(['ok', 'missing'], [8, 2]);
		const p = PACKAGES.find((x) => x.code === dep.pkg);
		const roomType = rng.weighted(['quad', 'triple', 'double'], [6, 3, 1]);
		const total = p.price + ROOM_ADD[roomType];
		const stage = near ? rng.weighted(['paid', 'late', 'installment'], [8, 1, 2]) : rng.weighted(['dp', 'installment', 'paid', 'late'], [3, 5, 2, 1]);
		const paid = stage === 'paid' ? total : stage === 'dp' ? Math.round((total * 0.3) / 50000) * 50000 : Math.round((total * rng.float(0.4, 0.9)) / 50000) * 50000;
		out.push({
			id: `JM-${String(i + 1).padStart(4, '0')}`,
			name: `${first} ${last}`,
			gender: female ? 'F' : 'M',
			age,
			city: rng.pick(CITIES),
			phone: `08${rng.pick(['12', '13', '21', '52', '57', '77', '81', '95'])}-${rng.digits(4)}-${rng.digits(4)}`,
			passportNo: `B${rng.digits(7)}`,
			mahram: mahramNeeded ? `${rng.pick(MALE)} ${last}` : female && rng.bool(0.4) ? `${rng.pick(MALE)} ${last}` : '',
			departure: dep.id,
			depDate: dep.date,
			pkg: dep.pkg,
			roomType,
			room: `${rng.pick(['M', 'D'])}-${rng.int(2, 9)}${String(rng.int(1, 24)).padStart(2, '0')}`,
			passport,
			visa,
			mening,
			book,
			photo,
			total,
			paid,
			stage,
			nextDue: iso(new Date(REF_DATE.getTime() + (stage === 'late' ? -rng.int(2, 18) : rng.int(3, 40)) * DAY)),
			installments: rng.int(2, 6)
		});
	}
	return out;
}
export const JAMAAH = makeJamaah();

/** Jumlah dokumen yang sudah beres (0-5). */
export function docScore(/** @type {any} */ j) {
	return ['passport', 'visa', 'mening', 'book', 'photo'].filter((k) => j[k] === 'ok').length;
}

/** Deret mingguan: pendaftaran vs tahun lalu (12 minggu). */
export function weeklySeries() {
	const rng = createRng(9);
	let v = 7;
	return Array.from({ length: 12 }, (_, i) => {
		v = Math.max(3, Math.min(22, v + rng.int(-2, 3)));
		return { week: i + 1, cur: v, prev: Math.max(2, v - rng.int(-2, 5)) };
	});
}

/** Deret kecil untuk sparkline. */
export function spark(seed, n = 14, base = 10, vol = 4) {
	const rng = createRng(seed);
	let v = base;
	return Array.from({ length: n }, () => (v = Math.max(1, v + rng.int(-vol, vol + 1))));
}

/** Denah kursi satu grup: 6 kursi per baris (3-3). status: paid | part | hold | free. */
export function seatsFor(/** @type {any} */ dep) {
	const rng = createRng(dep.id.split('').reduce((s, ch) => s * 31 + ch.charCodeAt(0), 7) >>> 0);
	const people = JAMAAH.filter((j) => j.departure === dep.id);
	const rows = Math.ceil(dep.quota / 6);
	const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
	const taken = new Set();
	while (taken.size < Math.min(dep.filled, dep.quota)) taken.add(rng.int(0, dep.quota - 1));
	let pi = 0;
	return Array.from({ length: rows * 6 }, (_, i) => {
		const id = `${21 + Math.floor(i / 6)}${letters[i % 6]}`;
		if (i >= dep.quota) return { id, status: 'none' };
		if (!taken.has(i)) return { id, status: 'free' };
		const j = people[pi++];
		const name = j ? j.name : `${rng.pick(rng.bool() ? FEMALE : MALE)} ${rng.pick(FAMILY)}`;
		const pct = j ? j.paid / j.total : rng.float(0.3, 1);
		const status = pct >= 0.999 ? 'paid' : rng.bool(0.08) ? 'hold' : 'part';
		return { id, status, name, pkg: dep.pkg, room: j?.room ?? `M-${rng.int(2, 9)}${String(rng.int(1, 24)).padStart(2, '0')}`, pct, docs: j ? docScore(j) : rng.int(2, 5), jid: j?.id ?? '' };
	});
}

/** Ringkasan status kursi semua keberangkatan aktif. */
export function seatTotals() {
	const tot = { paid: 0, part: 0, hold: 0, free: 0 };
	for (const d of DEPARTURES.filter((x) => x.status !== 'arrived' && x.status !== 'departed')) for (const s of seatsFor(d)) if (s.status in tot) tot[s.status]++;
	return tot;
}
