import type { Metadata } from 'next';
import { HOME_BANNER_ASPECT, HOME_BANNER_WRAPPER } from '@/lib/brand';

const OG_WIDTH = 1024;
const OG_HEIGHT = Math.round(OG_WIDTH / HOME_BANNER_ASPECT);

export const DEFAULT_OG_ALT =
  'Dark Mystery: Spellbound — mystical art banner by Sukh D. H. Khokhar';

type PageMetaInput = {
  /** Full title (used as-is, no template suffix) */
  title: string;
  description: string;
  /** Path including any query string, e.g. "/about?tab=reviews" */
  path: string;
  /** Optional page-specific social image (path or absolute URL) */
  image?: { url: string; width?: number; height?: number; alt?: string };
};

/** Per-page metadata: unique title/description, self-canonical and matching og:url / twitter. */
export function pageMeta({ title, description, path, image }: PageMetaInput): Metadata {
  const img = image ?? {
    url: HOME_BANNER_WRAPPER,
    width: OG_WIDTH,
    height: OG_HEIGHT,
    alt: DEFAULT_OG_ALT,
  };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'en_CA',
      siteName: 'Sukh D. H. Khokhar',
      url: path,
      title,
      description,
      images: [{ url: img.url, width: img.width, height: img.height, alt: img.alt ?? DEFAULT_OG_ALT }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [img.url],
    },
  };
}

type SP = Record<string, string | string[] | undefined>;
export function firstParam(sp: SP, key: string): string | undefined {
  const v = sp[key];
  return Array.isArray(v) ? v[0] : v;
}
