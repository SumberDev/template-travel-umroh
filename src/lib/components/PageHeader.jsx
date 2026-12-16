/**
 * Judul halaman dashboard: breadcrumb di atas, judul serif, aksi di kanan.
 * @param {{ title: string, crumb?: import('react').ReactNode, actions?: import('react').ReactNode }} props
 */
export default function PageHeader({ title, crumb, actions }) {
	return (
		<div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
			<div className="min-w-0">
				{crumb}
				<h1 className="font-display mt-1 text-[2rem] leading-none font-semibold tracking-tight text-fg sm:text-[2.5rem]">{title}</h1>
			</div>
			{actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
		</div>
	);
}
