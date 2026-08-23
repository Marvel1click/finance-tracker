import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import MobileBottomNav from '@/components/MobileBottomNav';
import DemoNotice from '@/components/DemoNotice';
import Footer from '@/components/Footer';

const geist = Geist({ variable: '--font-sans', subsets: ['latin'], display: 'swap' });
const mono = Geist_Mono({ variable: '--font-mono', subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://finance-tracker-4ih4.onrender.com'),
  title: { default: 'Luma Ledger — A calmer money view', template: '%s | Luma Ledger' },
  description: 'A browser-only budgeting companion demo for reviewing spending, goals, cash flow and an illustrative investment snapshot.',
  applicationName: 'Luma Ledger',
  manifest: '/manifest.json',
  icons: { icon: '/favicon.svg' },
  openGraph: { title: 'Luma Ledger — A calmer money view', description: 'Explore a fictional, browser-only budgeting companion demo.', url: '/', siteName: 'Luma Ledger', images: [{ url: '/images/luma-ledger-hero-2026.png', width: 1800, height: 1200, alt: 'Abstract layered artwork in sage and warm amber' }], type: 'website' },
  twitter: { card: 'summary_large_image', title: 'Luma Ledger — A calmer money view', description: 'A fictional browser-only budgeting companion demo.', images: ['/images/luma-ledger-hero-2026.png'] },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#29483f', colorScheme: 'light' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-scroll-behavior="smooth"><body className={`${geist.variable} ${mono.variable} min-h-screen overflow-x-hidden`}><DemoNotice /><Header /><main className="min-h-[70vh]">{children}</main><Footer /><MobileBottomNav /></body></html>;
}
