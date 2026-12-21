import type { Metadata, Viewport } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import './globals.css';
import Header from '@/components/Header';
import MobileBottomNav from '@/components/MobileBottomNav';
import DemoNotice from '@/components/DemoNotice';
import Footer from '@/components/Footer';
import { siteUrl } from '@/lib/metadata';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Luma Ledger: a calmer money view', template: '%s | Luma Ledger' },
  description: 'A browser-only budgeting demo for reviewing spending, bills, goals and an illustrative investment snapshot.',
  applicationName: 'Luma Ledger',
  manifest: '/manifest.json',
  icons: { icon: '/favicon.svg' },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#29483f', colorScheme: 'light' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-GB" data-scroll-behavior="smooth"><body className={`${GeistSans.variable} ${GeistMono.variable} min-h-screen overflow-x-hidden`}><a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[80] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:font-bold">Skip to content</a><DemoNotice /><Header /><main id="main-content" className="min-h-[70vh]">{children}</main><Footer /><MobileBottomNav /></body></html>;
}
