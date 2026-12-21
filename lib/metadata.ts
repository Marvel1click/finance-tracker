import type { Metadata } from 'next';

export const siteUrl = 'https://finance-tracker-4ih4.onrender.com';

const image = { url: '/images/luma-ledger-hero-2026.png', width: 1800, height: 1200, alt: 'Abstract layered artwork in sage and warm amber' };

/** Title, description, canonical and share data for one page. */
export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: 'Luma Ledger', title, description, url: path, images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  };
}
