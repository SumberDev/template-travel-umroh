/**
 * Website Rihlah Umroh untuk calon jamaah: manifesto pemilik, janji, tarif, jadwal, ulasan, tanya jawab, kantor.
 * Panel admin ada di /dashboard (tautan kecil "Masuk" untuk staf).
 */
import { useState } from 'react';
import Nav from './landing/Nav.jsx';
import Hero from './landing/Hero.jsx';
import Janji from './landing/Janji.jsx';
import Tariff from './landing/Tariff.jsx';
import Schedule from './landing/Schedule.jsx';
import Reviews from './landing/Reviews.jsx';
import Faq from './landing/Faq.jsx';
import Office from './landing/Office.jsx';
import Footer from './landing/Footer.jsx';
import ReservationForm from './landing/ReservationForm.jsx';
import Modal from '../lib/components/Modal.jsx';
import { t } from '../lib/i18n/index.js';

export default function Landing() {
	const [join, setJoin] = useState(false);
	const open = () => setJoin(true);
	return (
		<>
			<title>{`${t('brand.name')}: ${t('landing.hero.line1')} ${t('landing.hero.line2')}`}</title>
			<Nav onJoin={open} />
			<main>
				<Hero onJoin={open} />
				<Janji />
				<Tariff onJoin={open} />
				<Schedule onJoin={open} />
				<Reviews />
				<Faq />
				<Office />
			</main>
			<Footer />
			<Modal open={join} onClose={() => setJoin(false)} title={t('landing.office.form.modalTitle')} description={t('landing.office.form.note')}>
				<ReservationForm idp="modal" onDone={() => setJoin(false)} />
			</Modal>
		</>
	);
}
