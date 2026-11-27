import type { Metadata } from 'next';
import GalleryPageClient from './GalleryPageClient';
import { loadGalleryCollectionsFromDisk, loadGalleryImagesFromDisk } from '@/lib/load-gallery-images';
import { SEO } from '@/lib/page-seo';
import { firstParam, pageMeta } from '@/lib/seo';
import { JsonLd, breadcrumbJsonLd } from '@/components/public/JsonLd';
import { getSiteUrl } from '@/lib/site-url';


type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

const GALLERY_SEO = [SEO.gallery1, SEO.gallery2, SEO.gallery3, SEO.gallery4];

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const n = Math.min(4, Math.max(1, parseInt(firstParam(await searchParams, 'g') || '1', 10) || 1));
  return pageMeta({ ...GALLERY_SEO[n - 1], path: n === 1 ? '/gallery' : `/gallery?g=${n}` });
}

export default async function GalleryPage({ searchParams }: Props) {
  await searchParams; // render on the server per request so headings are in the HTML
  const collections = loadGalleryCollectionsFromDisk();
  const images = loadGalleryImagesFromDisk();

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(getSiteUrl(), [{ name: 'Gallery', path: '/gallery' }])} />
      <GalleryPageClient collections={collections} allImages={images} />
    </>
  );
}
