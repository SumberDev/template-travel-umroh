/**
 * Menu sidebar panel admin. `label` = KUNCI i18n, `short` = singkatan saat sidebar diciutkan. Tanpa ikon: teks dan hitungan.
 * Hitungan dibaca dari data contoh; ganti dengan jumlah dari API Anda.
 */
import { DEPARTURES, JAMAAH, makePackageRows } from '../data/dummy.js';

const packages = makePackageRows();

/** @typedef {{ href: string, label: string, short: string, count?: number, alert?: boolean }} NavItem */

/** @type {NavItem[]} */
export const NAV = [
	{ href: '/dashboard', label: 'nav.dashboard', short: 'BR' },
	{ href: '/dashboard/paket', label: 'nav.paket', short: 'PK', count: packages.length },
	{ href: '/dashboard/jamaah', label: 'nav.jamaah', short: 'JM', count: JAMAAH.length },
	{ href: '/dashboard/keberangkatan', label: 'nav.keberangkatan', short: 'KB', count: DEPARTURES.filter((d) => d.status !== 'arrived').length },
	{ href: '/dashboard/pembayaran', label: 'nav.pembayaran', short: 'PB', count: JAMAAH.filter((j) => j.stage === 'late').length, alert: true },
	{ href: '/dashboard/dokumen', label: 'nav.dokumen', short: 'DK', count: JAMAAH.filter((j) => ['passport', 'visa', 'mening', 'book', 'photo'].some((k) => j[k] === 'missing')).length, alert: true }
];

/** Peta href -> kunci label, dipakai breadcrumb. */
export const NAV_LABELS = Object.fromEntries(NAV.map((i) => [i.href, i.label]));
