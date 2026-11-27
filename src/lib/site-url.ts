/** Live custom domain (WhatsApp / OG must match a host that serves `/public` assets). */
export const CANONICAL_SITE_URL = 'https://www.sukhkhokhar.com';

/**
 * Canonical public site origin (canonical tags, Open Graph, sitemap, schema, absolute asset URLs).
 * In production this is ALWAYS the www domain, regardless of env vars, so a stale
 * NEXT_PUBLIC_SITE_URL (non-www or vercel.app) can never leak into SEO output.
 */
export function getSiteUrl(): string {
  if (process.env.NODE_ENV === 'production') return CANONICAL_SITE_URL;
  return process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'http://localhost:3000';
}

export function absolutePublicUrl(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return new URL(normalized, getSiteUrl()).toString();
}
