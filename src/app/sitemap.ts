import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://graphikardia.com';

  const routes = [
    { path: '', priority: 1.0 },
    { path: '/work', priority: 0.9 },
    { path: '/case-studies', priority: 0.9 },
    { path: '/services', priority: 0.9 },
    { path: '/about', priority: 0.7 },
    { path: '/contact', priority: 0.8 },
    { path: '/privacy', priority: 0.3 },
    { path: '/terms', priority: 0.3 },
    { path: '/cookies', priority: 0.3 },
    { path: '/refund', priority: 0.3 },
  ].map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: '2026-09-11',
    changeFrequency: 'monthly' as const,
    priority: route.priority,
  }));

  return routes;
}