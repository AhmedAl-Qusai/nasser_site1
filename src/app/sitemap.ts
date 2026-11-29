import type { MetadataRoute } from 'next';
import { articles } from '@/data/articles';
import { categories } from '@/data/categories';
import { siteUrl } from '@/data/siteConfig';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: '/', priority: 1.0 },
    { path: '/services/', priority: 0.9 },
    { path: '/portfolio/', priority: 0.9 },
    { path: '/studio/', priority: 0.9 },
    { path: '/calculator/', priority: 0.85 },
    { path: '/quality/', priority: 0.85 },
    { path: '/products/', priority: 0.85 },
    { path: '/blog/', priority: 0.9 },
    { path: '/process/', priority: 0.75 },
    { path: '/about/', priority: 0.75 },
    { path: '/contact/', priority: 0.8 },
  ];
  return [
    ...pages.map((p) => ({ url: `${siteUrl}${p.path}`, priority: p.priority })),
    ...categories.map((c) => ({ url: `${siteUrl}/products/${c.slug}/`, priority: 0.85 })),
    ...articles.map((a) => ({ url: `${siteUrl}/blog/${a.slug}/`, priority: 0.8 })),
  ];
}
