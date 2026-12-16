/**
 * Daftar rute (React Router, mode deklaratif). Tulis path ABSOLUT literal: vite.config.js membacanya untuk membuat build/<rute>/index.html.
 * Landing dimuat langsung; halaman lain lazy. <App> berlangganan bahasa aktif sehingga seluruh pohon ikut berganti bahasa.
 */
import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route } from 'react-router';
import Landing from './routes/Landing.jsx';
import AuthLayout from './routes/auth/AuthLayout.jsx';
import AppShell from './lib/layout/AppShell.jsx';
import Toaster from './lib/components/Toaster.jsx';
import { i18n, t, useI18n } from './lib/i18n/index.js';

const Login = lazy(() => import('./routes/auth/Login.jsx'));
const Register = lazy(() => import('./routes/auth/Register.jsx'));
const ForgotPassword = lazy(() => import('./routes/auth/ForgotPassword.jsx'));
const Dashboard = lazy(() => import('./routes/dashboard/Dashboard.jsx'));
const Paket = lazy(() => import('./routes/dashboard/Paket.jsx'));
const Jamaah = lazy(() => import('./routes/dashboard/Jamaah.jsx'));
const Keberangkatan = lazy(() => import('./routes/dashboard/Keberangkatan.jsx'));
const Pembayaran = lazy(() => import('./routes/dashboard/Pembayaran.jsx'));
const Dokumen = lazy(() => import('./routes/dashboard/Dokumen.jsx'));
const NotFound = lazy(() => import('./routes/NotFound.jsx'));

export default function App() {
	useI18n();
	useEffect(() => {
		i18n.ready();
	}, []);

	return (
		<>
			<meta name="description" content={t('meta.description')} />
			<Suspense fallback={null}>
				<Routes>
					<Route path="/" element={<Landing />} />
					<Route element={<AuthLayout />}>
						<Route path="/login" element={<Login />} />
						<Route path="/register" element={<Register />} />
						<Route path="/forgot-password" element={<ForgotPassword />} />
					</Route>
					<Route path="/dashboard" element={<AppShell />}>
						<Route index element={<Dashboard />} />
						<Route path="/dashboard/paket" element={<Paket />} />
						<Route path="/dashboard/jamaah" element={<Jamaah />} />
						<Route path="/dashboard/keberangkatan" element={<Keberangkatan />} />
						<Route path="/dashboard/pembayaran" element={<Pembayaran />} />
						<Route path="/dashboard/dokumen" element={<Dokumen />} />
					</Route>
					<Route path="*" element={<NotFound />} />
				</Routes>
			</Suspense>
			<Toaster />
		</>
	);
}
