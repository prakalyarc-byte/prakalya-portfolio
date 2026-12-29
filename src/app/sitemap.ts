import type { MetadataRoute } from 'next';
import { projects } from '@/content/projects';
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '',
    '/work',
    '/explore',
    '/connections',
    '/evolution',
    '/about',
    '/resume',
    '/recruiter',
    '/contact',
    ...projects.map((p) => `/work/${p.id}`),
  ].map((path) => ({
    url: `https://prakalya.dev${path}`,
    changeFrequency: 'monthly',
    priority: path === '' ? 1 : path.startsWith('/work/') ? 0.8 : 0.6,
  }));
}
