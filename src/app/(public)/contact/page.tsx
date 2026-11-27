import { Metadata } from 'next';
import { Suspense } from 'react';
import { serverPublicApi } from '@/services/server-public-api';
import { SectionPageShell } from '@/components/public/SectionPageShell';
import { ContactForm } from '@/components/forms/ContactForm';
import { CONTACT_LINKS } from '@/lib/contact-info';
import { SEO } from '@/lib/page-seo';
import { pageMeta } from '@/lib/seo';
import { JsonLd, breadcrumbJsonLd } from '@/components/public/JsonLd';
import { getSiteUrl } from '@/lib/site-url';


export async function generateMetadata(): Promise<Metadata> {
  return pageMeta({ ...SEO.contact, path: '/contact' });
}

export default async function ContactPage() {
  const [page, settings] = await Promise.all([
    serverPublicApi.getPage('contact').catch(() => null),
    serverPublicApi.getSettings().catch(() => null),
  ]);

  const hero = page?.sections?.find((s) => s.sectionKey === 'hero');
  const artPalUrl = settings?.general?.artPalUrl || CONTACT_LINKS.artPal;
  const authorWebsite = CONTACT_LINKS.mysteryOfTheRose;

  return (
    <>
    <JsonLd data={breadcrumbJsonLd(getSiteUrl(), [{ name: 'Contact', path: '/contact' }])} />
    <SectionPageShell showRose={false}>
      <header className="text-center mb-5">
        <p className="text-[10px] tracking-[0.25em] uppercase text-artist-crimson font-bold mb-2">
          {hero?.eyebrow || 'Contact'}
        </p>
        <h1 className="font-display text-xl sm:text-2xl text-artist-crimson uppercase font-bold">
          {hero?.heading || 'Get in Touch'}
        </h1>
        <p className="text-[15px] mt-2 font-semibold max-w-xl mx-auto">
          {hero?.description ||
            'Send your name, phone number, and message using the form below. Original paintings are viewed and collected through the online gallery — not sold on this site.'}
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 max-w-4xl mx-auto">
        <div className="min-w-0">
          <h2 className="font-display text-lg text-artist-crimson font-bold mb-4">Send a Message</h2>
          <Suspense fallback={<div className="text-gallery-black/70">Loading form...</div>}>
            <ContactForm />
          </Suspense>
        </div>

        <div className="min-w-0">
          <h2 className="font-display text-lg text-artist-crimson font-bold mb-4">Art &amp; Books Online</h2>
          <div className="space-y-4 text-[15px] font-semibold">
            <p className="text-gallery-black/85 leading-relaxed">
              Paintings are not purchased on this website. Please visit the online art gallery for available work,
              pricing, and collecting.
            </p>
            <div>
              <p className="text-artist-crimson text-xs mb-1 tracking-wide uppercase font-bold">Online Art Gallery</p>
              <a
                href={artPalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gallery-black break-all hover:text-artist-crimson underline"
              >
                {CONTACT_LINKS.artPalLabel}
              </a>
            </div>
            <div>
              <p className="text-artist-crimson text-xs mb-1 tracking-wide uppercase font-bold">Author Website</p>
              <a
                href={authorWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gallery-black break-all hover:text-artist-crimson underline"
              >
                {CONTACT_LINKS.mysteryOfTheRoseLabel}
              </a>
            </div>
          </div>
        </div>
      </div>

    </SectionPageShell>
    </>
  );
}
