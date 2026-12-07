import type { MetadataRoute } from 'next';
import { siteData } from '@/lib/data';
import { SITE_URL } from '@/lib/metadata';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['/', '/about/', '/projects/', '/blog/', '/timeline/', '/resume/', '/now/'];
  const projects = siteData.projects.filter((project) => project.slug).map((project) => `/projects/${project.slug}/`);
  const summaries = siteData.posts.filter((post) => post.slug).map((post) => `/blog/${post.slug}/`);
  return [...routes, ...projects, ...summaries].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date('2026-12-07'),
    changeFrequency: route === '/' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1 : route.startsWith('/projects/') ? 0.8 : 0.7,
  }));
}
