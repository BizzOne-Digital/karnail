import { Suspense } from 'react';
import { Metadata } from 'next';
import BooksPageClient from './BooksPageClient';
import { SectionPageShell } from '@/components/public/SectionPageShell';
import { SEO } from '@/lib/page-seo';
import { firstParam, pageMeta } from '@/lib/seo';
import { JsonLd, breadcrumbJsonLd } from '@/components/public/JsonLd';
import { getSiteUrl } from '@/lib/site-url';


type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const tab = firstParam(await searchParams, 'tab');
  if (tab === 'by-author') {
    return pageMeta({ ...SEO.booksByAuthor, path: '/books?tab=by-author' });
  }
  // Default tab and ?tab=excerpts show the same content: one canonical URL.
  return pageMeta({ ...SEO.books, path: '/books' });
}

export default async function BooksPage({ searchParams }: Props) {
  await searchParams; // render on the server per request so headings are in the HTML
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(getSiteUrl(), [{ name: 'Books', path: '/books' }])} />
      <Suspense fallback={null}>
        <SectionPageShell>
          <BooksPageClient />
        </SectionPageShell>
      </Suspense>
    </>
  );
}
