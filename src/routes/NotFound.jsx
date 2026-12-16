import Button from '../lib/components/Button.jsx';
import { t } from '../lib/i18n/index.js';
import { link } from '../lib/utils/paths.js';

export default function NotFound() {
	return (
		<main className="grid min-h-dvh place-items-center bg-page px-6 text-center">
			<title>{`${t('error.notFound')} · ${t('brand.name')}`}</title>
			<div>
				<p className="font-display text-[7rem] leading-none font-semibold text-gold tabular-nums">404</p>
				<h1 className="font-display mt-2 text-3xl font-semibold text-fg">{t('error.notFound')}</h1>
				<p className="mx-auto mt-3 max-w-sm text-sm text-muted">{t('error.description')}</p>
				<Button href={link('/')} className="mt-7">
					{t('error.home')}
				</Button>
			</div>
		</main>
	);
}
