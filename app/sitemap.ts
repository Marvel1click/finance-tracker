import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://finance-tracker-4ih4.onrender.com';
  return ['/', '/budget', '/portfolio', '/analytics'].map(path => ({ url: `${base}${path}`, changeFrequency: 'monthly' as const, priority: path === '/' ? 1 : 0.7 }));
}
