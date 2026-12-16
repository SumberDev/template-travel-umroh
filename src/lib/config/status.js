/** Peta status -> warna Badge. Label diambil dari i18n `status.<kode>`. */
/** @type {Record<string, 'neutral'|'primary'|'accent'|'success'|'warning'|'danger'|'info'>} */
export const STATUS_TONE = {
	open: 'success',
	few: 'warning',
	full: 'danger',
	closed: 'neutral',
	scheduled: 'info',
	manifest: 'primary',
	departed: 'accent',
	arrived: 'success',
	delayed: 'danger',
	dp: 'warning',
	installment: 'info',
	paid: 'success',
	late: 'danger',
	ok: 'success',
	wip: 'warning',
	missing: 'danger'
};
