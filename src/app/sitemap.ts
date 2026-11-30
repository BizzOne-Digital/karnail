import { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/site-url';
import { serverPublicApi } from '@/services/server-public-api';

// Last real content update for each static route (update when page content changes).
const STATIC_PAGES: { path: string; priority: number; lastModified: string }[] = [
  { path: '', priority: 1, lastModified: '2026-11-30' },
  { path: '/about', priority: 0.8, lastModified: '2026-11-30' },
  { path: '/books', priority: 0.8, lastModified: '2026-11-30' },
  { path: '/gallery', priority: 0.8, lastModified: '2026-11-30' },
  { path: '/historical-background/1', priority: 0.6, lastModified: '2026-11-30' },
  { path: '/historical-background/2', priority: 0.6, lastModified: '2026-11-30' },
  { path: '/blog', priority: 0.8, lastModified: '2026-11-30' },
  { path: '/media-coverage', priority: 0.7, lastModified: '2026-11-30' },
  { path: '/testimonials', priority: 0.7, lastModified: '2026-11-30' },
  { path: '/faqs', priority: 0.7, lastModified: '2026-11-30' },
  { path: '/pricing', priority: 0.7, lastModified: '2026-11-30' },
  { path: '/contact', priority: 0.7, lastModified: '2026-11-30' },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl();

  const entries: MetadataRoute.Sitemap = STATIC_PAGES.map((p) => ({
    url: `${baseUrl}${p.path}`,
    lastModified: new Date(p.lastModified),
    changeFrequency: 'monthly' as const,
    priority: p.priority,
  }));

  try {
    const { data: blogs } = await serverPublicApi.getBlogs({ limit: 200 });
    for (const blog of blogs) {
      entries.push({
        url: `${baseUrl}/blog/${blog.slug}`,
        lastModified: new Date(blog.publishDate),
        changeFrequency: 'monthly' as const,
        priority: 0.6,
      });
    }
  } catch {
    // Database unavailable at build time: ship the static routes only.
  }

  return entries;
}
