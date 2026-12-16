/**
 * Kerangka halaman manajemen: header + breadcrumb, strip ringkasan, tabel (cari, filter, urut, paginasi),
 * modal tambah/ubah dengan validasi, konfirmasi hapus, toast. Tiap halaman hanya memberi konfigurasi.
 */
import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import PageHeader from './PageHeader.jsx';
import DataTable from './DataTable.jsx';
import Modal from './Modal.jsx';
import Button from './Button.jsx';
import Input from './Input.jsx';
import Select from './Select.jsx';
import Breadcrumb from '../layout/Breadcrumb.jsx';
import { toast } from '../stores/toast.js';
import { t } from '../i18n/index.js';

/**
 * fields: [{ key, label, type?: 'text'|'number'|'date'|'tel'|'select', options?: {value,label}[], required?, min?, pattern?, patternMsg?, span? }]
 * @param {any} props
 */
export default function Manager({ title, addLabel, rows: initial, columns, searchKeys, cell, filter, fields, blank, toRow, itemName, strip, extraActions, pageSize = 10, rowKey = 'id', hideDelete = false, validate }) {
	const [rows, setRows] = useState(initial);
	const [params, setParams] = useSearchParams();
	const [open, setOpen] = useState(() => params.get('baru') === '1');
	const [editing, setEditing] = useState(/** @type {any} */ (null));
	const [form, setForm] = useState(() => blank());
	const [errors, setErrors] = useState(/** @type {Record<string, string>} */ ({}));
	const [del, setDel] = useState(/** @type {any} */ (null));
	const [fv, setFv] = useState('all');

	const shown = filter && fv !== 'all' ? rows.filter((r) => String(r[filter.key]) === fv) : rows;

	function openAdd() {
		setEditing(null);
		setForm(blank());
		setErrors({});
		setOpen(true);
	}
	function openEdit(/** @type {any} */ row) {
		setEditing(row);
		setForm({ ...blank(), ...Object.fromEntries(fields.map((f) => [f.key, String(row[f.key] ?? '')])), ...(row.__form ?? {}) });
		setErrors({});
		setOpen(true);
	}
	function close() {
		setOpen(false);
		if (params.get('baru')) {
			params.delete('baru');
			setParams(params, { replace: true });
		}
	}
	function save(/** @type {import('react').FormEvent} */ e) {
		e.preventDefault();
		const next = /** @type {Record<string, string>} */ ({});
		for (const f of fields) {
			const val = String(form[f.key] ?? '').trim();
			if (f.required !== false && !val) next[f.key] = t('validation.required');
			else if (f.type === 'number' && val && !(Number(val) >= (f.min ?? 1))) next[f.key] = t('validation.positive');
			else if (f.pattern && val && !f.pattern.test(val)) next[f.key] = t(f.patternMsg ?? 'validation.required');
		}
		if (!Object.keys(next).length && validate) Object.assign(next, validate(form, rows));
		setErrors(next);
		if (Object.keys(next).length) return;
		const row = toRow(form, editing, rows);
		setRows((list) => {
			const i = list.findIndex((r) => r[rowKey] === row[rowKey]);
			if (i >= 0) return list.map((r, n) => (n === i ? row : r));
			return [row, ...list];
		});
		toast.success(editing || rows.some((r) => r[rowKey] === row[rowKey]) ? t('toast.updated') : t('toast.created'));
		close();
	}

	return (
		<>
			<PageHeader
				title={title}
				crumb={<Breadcrumb />}
				actions={
					<>
						{extraActions}
						<Button data-testid="open-modal" onClick={openAdd} className="gap-1.5">
							<Plus className="size-4" aria-hidden="true" />
							{addLabel}
						</Button>
					</>
				}
			/>
			{strip && <div className="mb-5 grid grid-cols-1 gap-4 md:grid-cols-3">{strip}</div>}
			<div className="glass min-w-0 rounded-[var(--radius-card)] border border-line p-5 shadow-[var(--shadow-card)]">
				<DataTable
					rows={shown}
					rowKey={rowKey}
					columns={columns}
					searchKeys={searchKeys}
					pageSize={pageSize}
					cell={cell}
					initialQuery={params.get('q') ?? ''}
					toolbar={
						filter && (
							<Select aria-label={filter.label} value={fv} onChange={(e) => setFv(e.target.value)} options={[{ value: 'all', label: `${filter.label}: ${t('table.all')}` }, ...filter.options]} className="min-w-44" />
						)
					}
					actions={(row) => (
						<span className="inline-flex gap-1">
							{row.__extra}
							<button type="button" className="grid size-10 place-items-center rounded-[8px] text-muted hover:bg-surface-2 hover:text-fg" aria-label={`${t('action.edit')} ${itemName(row)}`} onClick={() => openEdit(row)}>
								<Pencil className="size-4" aria-hidden="true" />
							</button>
							{!hideDelete && (
								<button type="button" className="grid size-10 place-items-center rounded-[8px] text-muted hover:bg-red-500/10 hover:text-red-600 dark:hover:text-red-400" aria-label={`${t('action.delete')} ${itemName(row)}`} onClick={() => setDel(row)}>
									<Trash2 className="size-4" aria-hidden="true" />
								</button>
							)}
						</span>
					)}
				/>
			</div>

			<Modal
				open={open}
				onClose={close}
				title={editing ? `${t('action.edit')}: ${itemName(editing)}` : addLabel}
				footer={
					<>
						<Button variant="outline" onClick={close}>
							{t('action.cancel')}
						</Button>
						<Button type="submit" form="manager-form">
							{t('action.save')}
						</Button>
					</>
				}
			>
				<form id="manager-form" onSubmit={save} noValidate className="grid grid-cols-1 gap-4 sm:grid-cols-2">
					{fields.map((f) =>
						f.type === 'select' ? (
							<Select key={f.key} label={f.label} className={f.span ? 'sm:col-span-2' : ''} value={form[f.key] ?? ''} onChange={(e) => setForm((s) => ({ ...s, [f.key]: e.target.value }))} options={f.options} error={errors[f.key]} />
						) : (
							<Input key={f.key} label={f.label} className={f.span ? 'sm:col-span-2' : ''} type={f.type ?? 'text'} min={f.min} value={form[f.key] ?? ''} onChange={(e) => setForm((s) => ({ ...s, [f.key]: e.target.value }))} required={f.required !== false} error={errors[f.key]} />
						)
					)}
				</form>
			</Modal>

			<Modal
				open={!!del}
				onClose={() => setDel(null)}
				title={t('confirm.deleteTitle')}
				size="sm"
				footer={
					<>
						<Button variant="outline" onClick={() => setDel(null)}>
							{t('action.cancel')}
						</Button>
						<Button
							variant="danger"
							onClick={() => {
								setRows((list) => list.filter((r) => r[rowKey] !== del[rowKey]));
								setDel(null);
								toast.success(t('toast.deleted'));
							}}
						>
							{t('action.delete')}
						</Button>
					</>
				}
			>
				<p className="text-sm text-muted">{del && t('confirm.deleteText', { item: itemName(del) })}</p>
			</Modal>
		</>
	);
}

/** Kartu kecil untuk strip ringkasan. @param {{ title: string, label?: string, children: import('react').ReactNode }} props */
export function MiniCard({ title, label, children }) {
	return (
		<section className="glass min-w-0 rounded-[var(--radius-card)] border border-line p-4 shadow-[var(--shadow-card)]">
			<header className="mb-3 flex items-baseline justify-between gap-2">
				<h2 className="font-display text-lg leading-none font-semibold text-fg">{title}</h2>
				{label && <span className="text-[11px] text-muted">{label}</span>}
			</header>
			{children}
		</section>
	);
}
