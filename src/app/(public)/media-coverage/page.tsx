import { Metadata } from 'next';
import { MediaCoverageFigure } from '@/components/public/MediaCoverageFigure';
import { SectionPageShell } from '@/components/public/SectionPageShell';
import { MEDIA_COVERAGE_INSERTS } from '@/lib/media-coverage';
import { SEO } from '@/lib/page-seo';
import { pageMeta } from '@/lib/seo';
import { JsonLd, breadcrumbJsonLd } from '@/components/public/JsonLd';
import { getSiteUrl } from '@/lib/site-url';


export const metadata: Metadata = pageMeta({ ...SEO.media, path: '/media-coverage' });

export default function MediaCoveragePage() {
  const inserts = MEDIA_COVERAGE_INSERTS;

  return (
    <>
    <JsonLd data={breadcrumbJsonLd(getSiteUrl(), [{ name: 'Media Coverage', path: '/media-coverage' }])} />
    <SectionPageShell>
      <header className="text-center mb-6">
        <p className="text-[10px] tracking-[0.25em] uppercase text-artist-crimson font-bold mb-2">
          In the Press
        </p>
        <h1 className="font-display text-xl sm:text-2xl text-artist-crimson uppercase font-bold">
          Media Coverage
        </h1>
      </header>

      {inserts.length === 0 ? (
        <p className="text-center text-[15px] font-semibold text-gallery-black/75 max-w-md mx-auto">
          Media coverage features will appear here shortly.
        </p>
      ) : (
        <div className="space-y-6 max-w-[min(100%,64rem)] mx-auto">
          {inserts.map((item) => (
            <MediaCoverageFigure key={item.id} item={item} />
          ))}
        </div>
      )}
    </SectionPageShell>
    </>
  );
}
