import type { MetadataRoute } from 'next';

const BASE_URL = 'https://techbizzintegrators.in';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: Array<{ path: string; priority: number }> = [
    { path: '/', priority: 1.0 },
    { path: '/screen', priority: 0.8 },
    { path: '/cctv', priority: 0.8 },
    { path: '/case', priority: 0.8 },
    { path: '/about', priority: 0.8 },
    { path: '/certificate', priority: 0.8 },
    { path: '/contact', priority: 0.8 },
    { path: '/demo', priority: 0.8 },
    { path: '/led-displays-images', priority: 0.7 },
    { path: '/led-displays-videos', priority: 0.7 },
    { path: '/career', priority: 0.64 },
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified: new Date(),
    priority: route.priority,
  }));
}
